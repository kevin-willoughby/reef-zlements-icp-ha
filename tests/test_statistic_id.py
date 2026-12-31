"""History statistic ids must be accepted by Home Assistant for any tank name."""
import pytest

from homeassistant.components.recorder.statistics import valid_statistic_id

from custom_components.reef_zlements_icp.coordinator import history_statistic_id

ENTRY = "01JABCDEFGH1A2B3C4D"
AWKWARD = ["Риф", "海水缸", "淡水缸", "Récif", "Tank Риф", "🐠", "!!!", "___", ""]


@pytest.mark.parametrize("tank", AWKWARD)
def test_valid_for_any_name(tank):
    assert valid_statistic_id(history_statistic_id(ENTRY, tank, "alkalinity"))


def test_distinct_per_tank():
    # "Рif" starts with a Cyrillic letter and transliterates to the same text as "Rif".
    names = [*AWKWARD, "Риф ", "Рif", "Rif"]
    assert len({history_statistic_id(ENTRY, n, "alkalinity") for n in names}) == len(names)


@pytest.mark.parametrize(
    ("tank", "slug"), [("Reef 180", "reef_180"), ("My Tank", "my_tank"), ("Kevin's Tank", "kevin_s_tank")]
)
def test_ascii_ids_unchanged_since_1_1_2(tank, slug):
    assert history_statistic_id(ENTRY, tank, "alkalinity") == f"reef_zlements_icp:1a2b3c4d_{slug}_alkalinity"
