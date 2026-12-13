# Per-IP request limits. Counts are kept in memory, so each process has its own:
# point storage_uri at Redis before running more than one.
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
