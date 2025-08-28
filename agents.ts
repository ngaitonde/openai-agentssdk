import { Agent, run } from '@openai/agents';

import { setDefaultOpenAIKey } from '@openai/agents';

setDefaultOpenAIKey(process.env.OPENAI_API_KEY!);

const agent = new Agent({
  name: 'Haiku Agent',
  instructions: 'Always respond in haiku form.',
  model: 'o4-mini', // optional
});

const result = await run(agent, 'Write a haiku about recursion in programming.');
console.log(result.finalOutput);