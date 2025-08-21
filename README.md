# University Recommendation System

This project uses historical admissions data to recommend universities based on a student's GRE scores, GPA, and other factors.  It demonstrates a simple k‑nearest neighbors (KNN) approach to predicting which universities a candidate might be accepted to, based on the profiles of previously accepted students.

## Files

* **`University_Recommendation.py`** – Python script that reads admissions data, performs basic preprocessing, and trains a KNN classifier to predict university recommendations.
* **`Processed_data2.csv`** – Preprocessed admissions dataset containing GRE scores (Quantitative, Verbal, Analytical), cumulative GPA and the university each applicant was accepted by.  This file is used as input for the classifier.
* **`univ_names.csv`** – A list of unique university names used in the dataset.
* **`recommendation_plot.png`** – A simple scatter plot visualizing GRE Quantitative versus GRE Verbal scores from the dataset.
* **`requirements.txt`** – A list of Python dependencies required to run the project.

## Usage

1. **Install dependencies**

   Use `pip` to install the required Python packages:

   ```bash
   pip install -r requirements.txt
   ```

2. **Run the example script**

   Execute the recommendation script to preprocess the data and perform a sample KNN‑based prediction:

   ```bash
   python University_Recommendation.py
   ```

   The current script expects a file at `./data/csv/Final.csv`.  If you do not have this file, you can modify the path in the script to use the provided `Processed_data2.csv` instead.

## Visualizations

The repository includes a sample visualization of the data:

![GRE Scatter](recommendation_plot.png)

This scatter plot shows the relationship between applicants’ GRE Quantitative and Verbal scores.  You can generate additional plots or analyses by modifying the script or writing your own exploratory notebooks.

## License

This project is provided for educational purposes and does not include any warranty or guarantee of accuracy.  Use it as a starting point for experimenting with KNN classifiers on admissions data.