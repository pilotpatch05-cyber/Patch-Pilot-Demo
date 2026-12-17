"""
Rounding utilities for Money objects.

This module provides functionality for rounding decimal values according to
different rounding strategies.
"""

from decimal import (
    ROUND_CEILING,
    ROUND_DOWN,
    ROUND_FLOOR,
    ROUND_HALF_DOWN,
    ROUND_HALF_EVEN,
    ROUND_HALF_UP,
    ROUND_UP,
    Decimal,
)
from typing import Literal

RoundingModeStr = Literal[
    "HALF_UP",
    "HALF_DOWN",
    "BANKERS",
    "DOWN",
    "UP",
    "CEILING",
    "FLOOR",
    "HALF_ODD",
    "HALF_TOWARDS_ZERO",
    "HALF_AWAY_FROM_ZERO",
]


class RoundingMode:
    HALF_UP: RoundingModeStr = "HALF_UP"
    HALF_DOWN: RoundingModeStr = "HALF_DOWN"
    BANKERS: RoundingModeStr = "BANKERS"
    HALF_EVEN: RoundingModeStr = "BANKERS"
    DOWN: RoundingModeStr = "DOWN"
    UP: RoundingModeStr = "UP"
    CEILING: RoundingModeStr = "CEILING"
    FLOOR: RoundingModeStr = "FLOOR"
    HALF_ODD: RoundingModeStr = "HALF_ODD"
    HALF_TOWARDS_ZERO: RoundingModeStr = "HALF_TOWARDS_ZERO"
    HALF_AWAY_FROM_ZERO: RoundingModeStr = "HALF_AWAY_FROM_ZERO"


_DECIMAL_ROUNDING_MAP = {
    RoundingMode.HALF_UP: ROUND_HALF_UP,
    RoundingMode.HALF_DOWN: ROUND_HALF_DOWN,
    RoundingMode.BANKERS: ROUND_HALF_EVEN,
    RoundingMode.DOWN: ROUND_DOWN,
    RoundingMode.UP: ROUND_UP,
    RoundingMode.CEILING: ROUND_CEILING,
    RoundingMode.FLOOR: ROUND_FLOOR,
}


def _apply_half_odd(value: Decimal, places: int) -> Decimal:
    shifted = value * Decimal(10) ** places
    int_part = int(shifted)
    frac_part = shifted - int_part
    if abs(frac_part) == Decimal("0.5"):
        if int_part % 2 == 0:
            return Decimal(int_part + (1 if value >= 0 else -1)) / Decimal(10) ** places
        else:
            return Decimal(int_part) / Decimal(10) ** places
    else:
        return value.quantize(Decimal("0.1") ** places, rounding=ROUND_HALF_UP)


def _apply_half_towards_zero(value: Decimal, places: int) -> Decimal:
    shifted = value * Decimal(10) ** places
    int_part = int(shifted)
    frac_part = shifted - int_part
    if abs(frac_part) == Decimal("0.5"):
        return Decimal(int_part) / Decimal(10) ** places
    else:
        return value.quantize(Decimal("0.1") ** places, rounding=ROUND_HALF_UP)


def _apply_half_away_from_zero(value: Decimal, places: int) -> Decimal:
    shifted = value * Decimal(10) ** places
    int_part = int(shifted)
    frac_part = shifted - int_part
    if abs(frac_part) == Decimal("0.5"):
        return Decimal(int_part + (1 if value >= 0 else -1)) / Decimal(10) ** places
    else:
        return value.quantize(Decimal("0.1") ** places, rounding=ROUND_HALF_UP)


def apply_rounding(value: Decimal, mode: RoundingModeStr, places: int) -> Decimal:
    exponent = value.as_tuple().exponent
    if isinstance(exponent, int) and (
        exponent == -places or (exponent >= 0 and places == 0)
    ):
        return value

    if mode == RoundingMode.HALF_ODD:
        return _apply_half_odd(value, places)
    elif mode == RoundingMode.HALF_TOWARDS_ZERO:
        return _apply_half_towards_zero(value, places)
    elif mode == RoundingMode.HALF_AWAY_FROM_ZERO:
        return _apply_half_away_from_zero(value, places)

    if mode in _DECIMAL_ROUNDING_MAP:
        return value.quantize(
            Decimal("0.1") ** places,
            rounding=_DECIMAL_ROUNDING_MAP[mode],
        )

    raise ValueError(f"Unknown rounding mode: {mode}")
