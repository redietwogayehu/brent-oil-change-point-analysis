def calculate_log_returns(df):

    df["Log_Return"] = (
        np.log(df["Price"])
        -
        np.log(df["Price"].shift(1))
    )

    return df