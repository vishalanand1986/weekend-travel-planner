import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnableSequence } from '@langchain/core/runnables';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import SYSTEM_PROMPT from './config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export async function createTravelChain() {
  const dataPath = join(__dirname, '..', 'data', 'destinations.json');
  const destinationsData = await fs.readFile(dataPath, 'utf-8');
  const destinations = JSON.parse(destinationsData);

  const context = destinations.map(d => 
    `${d.name}: ${d.description} Vibe: ${d.vibe.join(', ')}. Budget: ₹${d.budget_range.min}-${d.budget_range.max}. Hidden gems: ${d.hidden_gems.join('; ')}.`
  ).join('\n\n');

  const prompt = PromptTemplate.fromTemplate(`${SYSTEM_PROMPT}

DESTINATIONS DATABASE:
{context}

USER QUERY:
{input}

Provide a complete, personalized weekend itinerary.`);

  const model = new ChatOpenAI({
    modelName: 'gpt-4o-mini',
    temperature: 0.7,
    openAIApiKey: process.env.OPENAI_API_KEY,
  });

  const chain = RunnableSequence.from([
    {
      context: () => context,
      input: (input) => input.input,
    },
    prompt,
    model,
    new StringOutputParser(),
  ]);

  return chain;
}
