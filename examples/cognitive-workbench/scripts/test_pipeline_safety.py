"""Tests for pipeline safety utilities — defensive None-handling and retry."""

import pytest
from pipeline_safety import safe_list, safe_dict, safe_str, NoneResponseError, retry, RetryExhausted


class TestSafeList:
    def test_key_present_with_list(self):
        assert safe_list({'a': [1, 2]}, 'a') == [1, 2]

    def test_key_absent(self):
        assert safe_list({}, 'a') == []

    def test_key_present_but_none(self):
        assert safe_list({'a': None}, 'a') == []

    def test_key_present_but_false(self):
        assert safe_list({'a': False}, 'a') == []

    def test_key_present_empty_list(self):
        assert safe_list({'a': []}, 'a') == []

    def test_dict_value_wrapped_in_list(self):
        assert safe_list({'a': {'x': 1}}, 'a') == [{'x': 1}]

    def test_data_not_a_dict(self):
        assert safe_list("not a dict", 'a') == []

    def test_data_is_none(self):
        assert safe_list(None, 'a') == []


class TestSafeDict:
    def test_key_present_with_dict(self):
        assert safe_dict({'a': {'x': 1}}, 'a') == {'x': 1}

    def test_key_absent(self):
        assert safe_dict({}, 'a') == {}

    def test_key_present_but_none(self):
        assert safe_dict({'a': None}, 'a') == {}

    def test_list_value_returns_empty_dict(self):
        assert safe_dict({'a': [1, 2]}, 'a') == {}

    def test_data_not_a_dict(self):
        assert safe_dict("not a dict", 'a') == {}

    def test_data_is_none(self):
        assert safe_dict(None, 'a') == {}


class TestSafeStr:
    def test_key_present(self):
        assert safe_str({'a': 'hello'}, 'a') == 'hello'

    def test_key_absent(self):
        assert safe_str({}, 'a') == ''

    def test_key_present_but_none(self):
        assert safe_str({'a': None}, 'a') == ''

    def test_custom_default(self):
        assert safe_str({'a': None}, 'a', 'fallback') == 'fallback'

    def test_data_not_a_dict(self):
        assert safe_str(None, 'a') == ''


class TestNoneResponseError:
    def test_is_exception(self):
        assert issubclass(NoneResponseError, Exception)

    def test_message(self):
        err = NoneResponseError("LLM returned None")
        assert str(err) == "LLM returned None"


class TestRetry:
    def test_succeeds_first_try(self):
        calls = []
        def fn():
            calls.append(1)
            return 'ok'
        assert retry(fn) == 'ok'
        assert len(calls) == 1

    def test_succeeds_on_second_try(self):
        attempt = [0]
        def fn():
            attempt[0] += 1
            if attempt[0] < 2:
                raise ValueError("transient")
            return 'ok'
        assert retry(fn, backoff=(0, 0, 0), retryable=(ValueError,)) == 'ok'
        assert attempt[0] == 2

    def test_exhausts_retries(self):
        def fn():
            raise ValueError("always fails")
        with pytest.raises(RetryExhausted) as exc_info:
            retry(fn, max_attempts=3, backoff=(0, 0, 0), retryable=(ValueError,))
        assert exc_info.value.attempts == 3
        assert isinstance(exc_info.value.last_error, ValueError)

    def test_non_retryable_raises_immediately(self):
        attempt = [0]
        def fn():
            attempt[0] += 1
            raise TypeError("not retryable")
        with pytest.raises(TypeError):
            retry(fn, retryable=(ValueError,))
        assert attempt[0] == 1

    def test_none_response_error_is_retryable(self):
        attempt = [0]
        def fn():
            attempt[0] += 1
            if attempt[0] < 3:
                raise NoneResponseError("null")
            return 'ok'
        assert retry(fn, backoff=(0, 0, 0), retryable=(NoneResponseError,)) == 'ok'
        assert attempt[0] == 3
