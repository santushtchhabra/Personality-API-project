# Personality Trait Identification API

A REST API built using **Node.js, Express.js, and MongoDB** that identifies a student's personality trait based on their academic performance.

## Features

- Accepts student name and marks in three subjects.
- Calculates the average marks automatically.
- Assigns grades based on predefined marks ranges stored in MongoDB.
- Identifies personality traits based on grade ranges.
- Saves student information in the database.
- Includes input validation and error handling.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

## Database Structure

The project uses three MongoDB collections:

1. **Students:** Stores student name, subject marks, average, and grade.
2. **GradeRanges:** Stores minimum and maximum marks with corresponding grades.
3. **PersonalityTraits:** Stores grade ranges and their corresponding personality traits.

## API Endpoint

**Identify Personality**

- Method: `POST`
- URL: `/api/personality/identify`

### Request Body

```json
{
  "name": "Rahul",
  "maths": 80,
  "science": 90,
  "english": 70
}
```

### Sample Response

```json
{
  "success": true,
  "message": "Personality identified successfully",
  "data": {
    "studentId": "YOUR_STUDENT_ID",
    "name": "Rahul",
    "marks": {
      "maths": 80,
      "science": 90,
      "english": 70
    },
    "average": 80,
    "grade": "B",
    "personality": "Creative"
  }
}
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project folder:

```bash
cd personality-api
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the server:

```bash
npm run dev
```

6. Open Postman and test the POST endpoint:

```text
http://localhost:5000/api/personality/identify
```

## API Testing

The API has been tested using Postman with valid and invalid student marks.

## Note

The grade ranges and personality mappings are sample configurations stored in MongoDB and can be modified as required.

## Author

Your Name
