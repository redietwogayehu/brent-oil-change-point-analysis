import pandas as pd
import numpy as np

from src.preprocessing import calculate_log_returns


def test_log_returns_creation():
    """
    Test that log returns are correctly calculated.
    """

    data = pd.DataFrame({
        "Price": [100, 105, 110, 120]
    })

    result = calculate_log_returns(data)

    # Check column exists
    assert "Log_Return" in result.columns

    # First value should be NaN because there is no previous price
    assert pd.isna(result["Log_Return"].iloc[0])

    # Remaining values should contain calculated returns
    assert result["Log_Return"].iloc[1:].notna().all()


def test_log_returns_values():

    data = pd.DataFrame({
        "Price": [100, 110]
    })

    result = calculate_log_returns(data)

    expected = np.log(110) - np.log(100)

    assert np.isclose(
        result["Log_Return"].iloc[1],
        expected
    )