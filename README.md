# WhatsApp-Driven Google Drive Assistant (n8n Workflow)

This project implements an intelligent WhatsApp-based assistant powered by **n8n**, which integrates with **Google Drive** to perform actions like listing files, deleting files, moving documents, and summarizing document content using **OpenAI**.

---

##  Features Implemented

-  WhatsApp Integration using **Twilio Sandbox**
-  Google Drive API for folder/file actions
-  OpenAI API for document summarization
-  Workflow organized with clear groups and comments
-  Command-based trigger system via WhatsApp
-  Dockerized deployment
-  Environment config via `.env` file

---

##  Commands via WhatsApp

Once the Twilio Sandbox is connected, you can message:

| Command                          | Function                                      |
|----------------------------------|-----------------------------------------------|
| `list files`                     | List files in your linked Google Drive folder |
| `delete <filename>`             | Delete the mentioned file                     |
| `move <filename> to <folder>`   | Move file to another folder                   |
| `summarise <filename>`          | AI Summary of the document (PDF/Docx/Google Doc) |

*Example*:  
`delete report2023.pdf`  
`summarise pitchdeck.pdf`

---

##  Project Structure


.
├── workflows/

│   └── whatsapp-google-drive.json       # Exported n8n workflow

├── scripts/

│   └── summarize.js                     # (Optional) helper script if needed

├── .env.example                         # Template for environment variables

├── README.md                            # Project documentation

└── docker-compose.yml                   # For running n8n in Docker


--- 

## Setup Instructions

**1. Clone the Repo**

- git clone 

- cd whatsapp-google-drive-assistant

---

**2. Setup Environment**

Rename .env.example to .env and fill in your keys:

## .env

**Twilio Credentials**

TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxx

TWILIO_AUTH_TOKEN=your_auth_token

TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886'

**Google API Credentials**

GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com

GOOGLE_CLIENT_SECRET=xxxxx

GOOGLE_REFRESH_TOKEN=xxxx

GOOGLE_REDIRECT_URI=https://developers.google.com/oauthplayground

GOOGLE_DRIVE_FOLDER_ID=your-default-folder-id

**OpenAI Key**

OPENAI_API_KEY=sk-xxxxx

---

**3. Start with Docker**

docker-compose up -d

This will start n8n with your workflow ready to import.

**Access n8n UI:**

➡️ http://localhost:5678/

---

**4. Import the Workflow**

Go to n8n → Click on “Import”

- Choose whatsapp-google-drive.json from the workflows/ folder.

Review node groups and set your credentials from .env.

---

**5. Twilio Sandbox Setup (for WhatsApp)**

Go to Twilio Console

**Navigate to “Messaging” → “Try it out” → “Send a WhatsApp message”**

Join the sandbox by sending the provided code to +14155238886

Set webhook URL in sandbox as:

- https://<your-public-n8n-host>/webhook/whatsapp-in

(If local, use ngrok to expose your port)

---

## Example Use

- Text list files → Returns list of file names in your Google Drive.

- Text summarise proposal.docx → Returns AI-generated summary.

- Text delete test.pdf → Deletes the file.