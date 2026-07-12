try:
    df = pd.read_csv(file_path)

except FileNotFoundError:
    raise FileNotFoundError(
        f"Dataset not found: {file_path}"
    )

except Exception as e:
    raise Exception(
        f"Error loading dataset: {e}"
    )