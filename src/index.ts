import { readFileSync } from "fs"

import { Bot } from "grammy"
import cron, { ScheduledTask } from "node-cron"

const bot = new Bot(process.env.BOT_TOKEN!)

const config = JSON.parse(
  readFileSync("./config.json", "utf8")
)

interface Rule {
  source: number
  userId: number
  targets: number[]
  cron: string
}

// Track jobs by ID
const jobs: { [jobId: string]: ScheduledTask } = {}

// Helper: unique ID for each job
function makeJobId(ruleIndex: number, messageId: number): string {
  return `${ruleIndex}_${messageId}`
}

bot.on("message", async (ctx) => {
  const chatId = ctx.chat.id
  const fromId = ctx.from?.id
  const messageId = ctx.message.message_id

  config.rules.forEach((rule: Rule, index: number) => {
    if (chatId === rule.source && fromId === rule.userId) {
      const jobId = makeJobId(index, messageId)

      // Create a one-time cron job
      jobs[jobId] = cron.schedule(rule.cron, async () => {
        try {
          for (const target of rule.targets) {
            await ctx.api.copyMessage(target, chatId, messageId)
          }
          console.log(
            `Forwarded message ${messageId} from rule ${index} to ${rule.targets}`
          )
        } catch (err) {
          console.error(`Failed to forward message ${messageId}`, err)
        } finally {
          // Stop & cleanup after one run
          jobs[jobId].stop()
          delete jobs[jobId]
          console.log(`Job ${jobId} completed and removed`)
        }
      })

      console.log(
        `Scheduled one-time job ${jobId} with cron "${rule.cron}" for targets ${rule.targets}`
      )
    }
  })
})

bot.start()
