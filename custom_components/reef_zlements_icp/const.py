"""Constants for Reef Zlements ICP."""
DOMAIN = "reef_zlements_icp"
BASE_URL = "https://icp.reef-zlements.com"
DEFAULT_SCAN_HOURS = 6
# Delay between page fetches while backfilling history (the site is slow; be polite).
BACKFILL_DELAY = 2.0
# Groups whose sensors are created disabled by default.
DISABLED_BY_DEFAULT_GROUPS = {"Pollutants"}
