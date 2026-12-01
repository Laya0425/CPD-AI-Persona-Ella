# CPD AI Persona-Ella

CPD AI Persona-Ella is a browser-based AI persona project. Ella is a fashion designer persona powered by the OpenAI Agents SDK and designed to remember earlier messages within the same conversation.

## Features

- Persona identity and behavior defined in `src/personas/001.json`.
- Express web server with a browser chat interface.
- Session memory isolated by a browser-generated `conversationId`.
- Conversation turns stored on the server and included in later Agent requests.
- Input validation, failed-request rollback, and a conversation-clear endpoint.

## AI-assisted implementation plan

1. Inspect the original stateless request flow in `src/index.js` and `public/app.js`.
2. Design per-conversation memory using a browser-generated `conversationId`.
3. Store each conversation's turns in a server-side `Map` and send the selected history to Ella.
4. Add validation, error rollback, and a delete endpoint for clearing a conversation.
5. Test the memory logic, JavaScript syntax, server routes, and the live browser conversation.
6. Commit the changes and push the finished project to GitHub.

## Implementation and verification

- Added session memory in `src/memory.js` and connected it to `src/index.js`.
- Updated `public/app.js` to send a unique conversation ID with each chat request.
- Added `scripts/test-memory.js` and verified it with `npm run test:memory`.
- Verified the two-turn test: “I have a dog named Cookie” → “What is my dog's name?” → Cookie.
- Confirmed that `.env` is ignored and no API key is included in the GitHub commits.
- Source code: [Laya0425/CPD-AI-Persona-Ella](https://github.com/Laya0425/CPD-AI-Persona-Ella)

Memory is intentionally held in server RAM. It lasts while the server process is running; persistent storage across restarts is not included.

## Requirements

- Node.js 22 or later
- npm
- An OpenAI API key with access to the configured model

## Setup

Clone the repository and install dependencies:

```bash
git clone https://github.com/Laya0425/CPD-AI-Persona-Ella.git
cd CPD-AI-Persona-Ella
npm install
```

Create a local `.env` file from `.env.example`:

```dotenv
OPENAI_API_KEY=your_actual_openai_api_key
OPENAI_MODEL=gpt-6-luna
```

Never commit `.env` or expose the API key in source code, screenshots, or documentation. `.env` is excluded by `.gitignore`.

## Run the application

```bash
npm start
```

Open <http://localhost:3000> in a browser and chat with Ella. On Windows PowerShell, use `npm.cmd start` if script execution policy blocks `npm start`.

## Test

Run the memory test:

```bash
npm run test:memory
```

Manual verification:

1. Send: `I have a dog named Cookie.`
2. Send: `What is my dog's name?`
3. Ella should answer that the dog's name is Cookie.

The original OpenAI connectivity check can be run with:

```bash
node scripts/test-openai.js
```

## Project structure

```text
public/
  index.html             Browser page
  style.css              Visual design
  app.js                 Browser chat interaction and conversation ID
  assets/                Persona images
src/
  index.js               Express server and API endpoints
  agent.js               Persona Agent configuration
  memory.js              In-memory conversation store
  personas/001.json      Ella's profile and behavior guidance
scripts/
  test-memory.js         Session memory test
  test-openai.js         API connectivity test
  prompt-openai.js       Direct Responses API demo
  prompt-agent.js        Minimal Agent demo
.env.example             Safe environment variable template
package.json             Dependencies and npm scripts
package-lock.json        Dependency lockfile
```

## Security

Keep API keys and personal conversation data private. Review `git status` before every push and confirm that `.env` is not included.
