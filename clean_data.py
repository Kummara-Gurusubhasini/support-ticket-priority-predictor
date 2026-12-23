import pandas as pd
from pathlib import Path

INPUT_PATH = Path(r"D:\support-ticket-project\cleaned_customer_support_tickets.csv")
OUTPUT_PATH = Path(r"D:\support-ticket-project\cleaned_customer_support_tickets.csv")
COLUMNS_TO_DROP = ["Customer Satisfaction Rating"]


def clean_data(input_path: Path = INPUT_PATH, output_path: Path = OUTPUT_PATH) -> None:
    df = pd.read_csv(input_path)
    original_rows = len(df)
    expected_columns = [col for col in df.columns if col not in COLUMNS_TO_DROP]

    # Remove excluded columns while keeping all remaining columns intact
    df = df.drop(columns=[col for col in COLUMNS_TO_DROP if col in df.columns])

    # Identify text and numeric columns without altering remaining column structure
    text_cols = df.select_dtypes(include=["object", "string"]).columns.tolist()
    numeric_cols = df.select_dtypes(include=["number"]).columns.tolist()

    # Strip extra whitespace (leading/trailing and repeated internal whitespace/newlines) from text columns
    for col in text_cols:
        mask = df[col].notna()
        df.loc[mask, col] = (
            df.loc[mask, col]
            .astype(str)
            .str.replace(r"\s+", " ", regex=True)
            .str.strip()
        )
        # Treat blank strings after stripping as missing
        df.loc[df[col] == "", col] = pd.NA

    # Remove duplicate rows
    rows_before_dedup = len(df)
    df = df.drop_duplicates()
    duplicates_removed = rows_before_dedup - len(df)

    # Fill missing text values with 'Not Provided'
    text_nulls_filled = 0
    for col in text_cols:
        null_count = int(df[col].isna().sum())
        if null_count > 0:
            df[col] = df[col].fillna("Not Provided")
            text_nulls_filled += null_count

    # Fill numeric nulls with the column median
    numeric_nulls_filled = 0
    for col in numeric_cols:
        null_count = int(df[col].isna().sum())
        if null_count > 0:
            median_value = df[col].median()
            df[col] = df[col].fillna(median_value)
            numeric_nulls_filled += null_count

    # Ensure remaining columns and order match expectations
    assert list(df.columns) == expected_columns, "Column structure changed unexpectedly."

    df.to_csv(output_path, index=False)

    print(f"Input file: {input_path}")
    print(f"Output file: {output_path}")
    print(f"Original rows: {original_rows}")
    print(f"Duplicates removed: {duplicates_removed}")
    print(f"New shape: {df.shape}")
    print(f"Remaining columns ({len(df.columns)}): {list(df.columns)}")
    print(f"Text missing values filled with 'Not Provided': {text_nulls_filled}")
    print(f"Numeric missing values filled with median: {numeric_nulls_filled}")
    print(f"Remaining nulls: {int(df.isna().sum().sum())}")


if __name__ == "__main__":
    clean_data()
