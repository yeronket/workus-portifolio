# Portfolio Backend Server

Express.js backend with support for both SQLite and MySQL databases.

## Email Configuration

The contact form sends email notifications when someone submits a message. Follow these steps to set it up:

### For Gmail:

1. **Enable 2-Step Verification:**
   - Go to your [Google Account](https://myaccount.google.com)
   - Navigate to **Security**
   - Enable **2-Step Verification** if not already enabled

2. **Generate App Password:**
   - In Security settings, find **App passwords**
   - Select app: **Mail**
   - Select device: **Other** (name it "Portfolio")
   - Click **Generate**
   - Copy the 16-character password (no spaces)

3. **Update `.env` file:**
   ```env
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   RECIPIENT_EMAIL=your-email@gmail.com
   ```

### For Other Email Services:

You can use other services like Outlook, Yahoo, etc.:

```env
# For Outlook
EMAIL_SERVICE=hotmail
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password

# For custom SMTP
EMAIL_HOST=smtp.your-domain.com
EMAIL_PORT=587
EMAIL_USER=your-email@your-domain.com
EMAIL_PASSWORD=your-password
```

**Note:** If email credentials are not configured, messages will still be saved to the database, but no email notification will be sent.

---

## GitHub Repository Import

The portfolio dashboard can import repositories from GitHub. Without a token, GitHub enforces a low unauthenticated API rate limit and will return a 403 error.

### Add a GitHub Personal Access Token

1. Create a fine-grained or classic personal access token at GitHub.
2. Grant it access to public repositories if needed.
3. Add it to the server `.env` file:

```env
GITHUB_TOKEN=ghp_your_token_here
```

If the token is missing, imports may fail with a rate-limit message even for valid GitHub usernames.

## Database Configuration

The server supports two database types:
- **SQLite** (default) - File-based, no setup required
- **MySQL** - Requires MySQL server installation

### Switch Between Databases

Edit the `.env` file:

```env
# For SQLite (default)
DB_TYPE=sqlite

# For MySQL
DB_TYPE=mysql
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=portfolio
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database

**Option A: Use SQLite (Default)**
- No additional setup needed
- Database file will be created automatically

**Option B: Use MySQL**
1. Install MySQL server on your system
2. Create a database:
   ```sql
   CREATE DATABASE portfolio;
   ```
3. Update `.env` file with your MySQL credentials
4. Change `DB_TYPE=mysql` in `.env`

### 3. Start Server
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### POST /api/contact
Save a contact message

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to work with you!"
}
```

**Response:**
```json
{
  "success": true,
  "id": 1,
  "message": "Message saved successfully!"
}
```

### GET /api/messages
Retrieve all messages (for admin use)

**Response:**
```json
{
  "messages": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "message": "Hello!",
      "created_at": "2024-01-01T12:00:00.000Z"
    }
  ]
}
```

## Database Schema

Both SQLite and MySQL use the same schema:

```sql
CREATE TABLE messages (
  id INTEGER/INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| DB_TYPE | Database type: 'sqlite' or 'mysql' | sqlite |
| MYSQL_HOST | MySQL server host | localhost |
| MYSQL_USER | MySQL username | root |
| MYSQL_PASSWORD | MySQL password | (empty) |
| MYSQL_DATABASE | MySQL database name | portfolio |
| PORT | Server port | 3000 |

## Troubleshooting

### MySQL Connection Issues
- Ensure MySQL server is running
- Verify credentials in `.env` file
- Check if database exists: `CREATE DATABASE portfolio;`
- Ensure MySQL user has proper permissions

### SQLite Issues
- Check file permissions in server directory
- Ensure `database.sqlite` file is writable
