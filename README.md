# Telegram Message Forwarding Bot

A Telegram bot that automatically forwards messages from specific users in source chats to multiple target chats based on customizable cron schedules.

## Features

- **Scheduled Forwarding**: Uses cron expressions to schedule message forwarding at specific times
- **User-Specific Filtering**: Only forwards messages from specified users
- **Multi-Target Support**: Forward a single message to multiple destination chats
- **Rule-Based Configuration**: Define multiple forwarding rules with different schedules
- **One-Time Execution**: Each scheduled forward executes once and cleans up automatically

## Prerequisites

- Node.js (v16 or higher)
- pnpm package manager
- A Telegram Bot Token (get one from [@BotFather](https://t.me/botfather))
- Chat IDs for source and target groups/channels

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd message_forwarding_telegram_bot
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `config.json` file in the root directory (see Configuration section)

4. Set your bot token as an environment variable:
```bash
export BOT_TOKEN="your-telegram-bot-token"
```

## Configuration

Create a `config.json` file with your forwarding rules:

```json
{
    "rules": [
        {
            "source": -1001234567890,
            "userId": 987654321,
            "targets": [
                -1002222222222,
                -1003333333333
            ],
            "cron": "0 */2 * * *"
        }
    ]
}
```

### Configuration Options

- **source**: Chat ID where the bot listens for messages
- **userId**: Telegram user ID whose messages should be forwarded
- **targets**: Array of chat IDs where messages will be forwarded
- **cron**: Cron expression defining when to forward the message

### Cron Expression Examples

- `"0 */2 * * *"` - Every 2 hours
- `"0 9 * * *"` - Daily at 9:00 AM
- `"0 12 * * 1"` - Every Monday at noon
- `"*/30 * * * *"` - Every 30 minutes

## Usage

### Development Mode

Run with hot-reload:
```bash
pnpm dev
```

### Production Mode

1. Build the project:
```bash
pnpm build
```

2. Start the bot:
```bash
pnpm start
```

## How It Works

1. The bot monitors messages in configured source chats
2. When a message from a specified user is detected, it creates a one-time scheduled task
3. At the scheduled time (based on the cron expression), the message is copied to all target chats
4. The scheduled task automatically stops and cleans up after execution

## Getting Chat IDs

To find chat IDs:
1. Add your bot to the desired group/channel
2. Send a message in the chat
3. Visit `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
4. Look for the `chat` object in the response to find the chat ID

## Project Structure

```
message_forwarding_telegram_bot/
├── src/
│   └── index.ts          # Main bot logic
├── dist/                 # Compiled JavaScript (generated)
├── config.json           # Forwarding rules configuration
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript configuration
└── nodemon.json          # Development server configuration
```

## Technologies

- **Grammy**: Modern Telegram bot framework
- **node-cron**: Task scheduling with cron expressions
- **TypeScript**: Type-safe development
- **Node.js**: Runtime environment

## License

ISC
