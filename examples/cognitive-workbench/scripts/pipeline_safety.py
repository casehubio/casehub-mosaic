"""Defensive utilities for LLM pipeline scripts.

The root cause of pipeline crashes is explicit None in LLM-returned dicts.
dict.get(key, default) does NOT protect against explicit None — it only
provides a default when the key is ABSENT. These utilities also handle
type mismatches (dict where list expected, list where dict expected).
"""

import time


class NoneResponseError(Exception):
    """Raised when an LLM returns a syntactically valid response that parses to None."""


class RetryExhausted(Exception):
    """Raised when all retry attempts have been exhausted."""

    def __init__(self, message, attempts, last_error):
        super().__init__(message)
        self.attempts = attempts
        self.last_error = last_error


def safe_list(data, key):
    val = data.get(key) if isinstance(data, dict) else None
    if isinstance(val, list):
        return val
    if isinstance(val, dict):
        return [val]
    return []


def safe_dict(data, key):
    val = data.get(key) if isinstance(data, dict) else None
    return val if isinstance(val, dict) else {}


def safe_str(data, key, default=''):
    val = data.get(key) if isinstance(data, dict) else None
    return val if isinstance(val, str) and val else default


def retry(fn, max_attempts=3, backoff=(2, 5, 10), retryable=(Exception,)):
    last_error = None
    for attempt in range(1, max_attempts + 1):
        try:
            return fn()
        except retryable as e:
            last_error = e
            if attempt < max_attempts:
                delay = backoff[min(attempt - 1, len(backoff) - 1)]
                time.sleep(delay)
        except Exception:
            raise
    raise RetryExhausted(
        f"Failed after {max_attempts} attempts: {last_error}",
        attempts=max_attempts,
        last_error=last_error,
    )
