// All text below is the candidate's own wording, copied exactly from
// Polaris_RAG_Assignment_Answers.txt. Prompts are the brief's wording.

export const company = "Polaris Aviation";
export const docLabel = "Candidate assignment";
export const title = "Your RAG project";
export const role = "Full Stack Engineer - Applied AI and Document Systems";

export const intro = {
  prompt:
    "Choose a retrieval-augmented generation (RAG) project you built for yourself or others. Show us one question it answered well and one it handled poorly.",
  answer: `I chose my RAG project, Querywise, which is an AI assistant agent that provides a combination of RAG-based document understanding and full agentic capabilities. Users can upload documents and ask questions about their content, and the system retrieves relevant information using document chunking, embeddings, and vector search to generate answers.

What makes Querywise stand out is that it goes beyond basic document question answering. It supports web search, tool calling, report generation and editing, and even human-in-the-loop functionality, where the agent can pause and request user approval before proceeding with certain actions. For example, users can ask it to check the weather, search for information, generate a report, and make changes to that report. It uses Ollama for local LLM inference and combines retrieval, tools, and agent workflows to handle different types of tasks through a single assistant.`,
};

export const build = {
  prompt:
    "Describe the problem you wanted to solve and which parts you personally designed or implemented. If it was a team project, identify one engineering decision you made.",
  answer: `I wanted to build an AI assistant that combines RAG-based document understanding with agentic behaviour. My goal was to bring both capabilities together in one assistant instead of keeping them separate.

With Querywise, users can upload documents and ask questions about their content. They can also use it for general tasks like web searches, checking the weather, using different tools, and generating reports. The idea was to let users search their documents, explore additional information from the web, get different insights, and turn that information into reports that they can also edit.

I personally designed and implemented the entire project from start to finish. This included the complete UI and UX, the backend, and the whole RAG pipeline.

I also designed the agent workflow, including which tools the assistant should have, how tool calling should work, and how it should handle multi-step tasks. I implemented human-in-the-loop functionality as well, allowing users to review and approve certain actions before the agent proceeds.`,
};

export const walk = {
  heading: "Walk us through both questions",
  prompt: "Include these four details for each question.",
};

export const prompts = {
  question: "Quote the original question. It can be one you asked.",
  evidence:
    "Show the relevant excerpts the system retrieved, or say if it retrieved nothing.",
  answer: "Quote the answer the system returned.",
  judgment:
    "What did the answer get right or wrong? Point to the source or missing evidence that led you to that conclusion.",
};

const P = {
  products: {
    title: "2. PRODUCTS",
    text: `2.1 Falcon X1
An entry-level camera drone launched in 2021. It weighs 410 grams, flies for 22 minutes on one charge and has a range of 2 kilometres. Production of the Falcon X1 stopped in August 2024.
2.2 Falcon X2
A mid-range camera drone launched in 2023. It weighs 560 grams, flies for 34 minutes on one charge and has a range of 6 kilometres. It records 4K video and has obstacle sensors on the front and bottom.
2.3 Mule M5
A warehouse robot launched in 2022. It carries loads of up to 150 kilograms and runs for 9 hours on one charge. It follows floor markers and stops automatically when a person is within 1 metre.`,
  },
  warranty: {
    title: "3. WARRANTY",
    text: `3.1 Drone body
The body and motors of every Falcon drone have a warranty of 24 months from the date of purchase.
3.2 Drone batteries
Falcon X1 batteries have a warranty of 6 months.
Falcon X2 batteries have a warranty of 12 months.
3.3 Warehouse robots
The Mule M5, including its battery, has a warranty of 36 months.
3.4 What is not covered
Warranty does not cover water damage, crash damage, or batteries that are swollen because a third-party charger was used.`,
  },
  centres: {
    title: "4. SERVICE CENTRES",
    text: `Zentara has three service centres. Customers must send products to the centre for their region.
North region (Delhi, Uttar Pradesh, Punjab, Haryana): Jaipur service centre.
West region (Maharashtra, Gujarat, Goa): Nagpur service centre.
South region (Tamil Nadu, Karnataka, Kerala, Telangana): Coimbatore service centre.
The Indore head office does not accept products for repair.`,
  },
  claim: {
    title: "5. HOW TO MAKE A WARRANTY CLAIM",
    text: `Step 1: Raise a ticket on the support portal and attach the purchase invoice.
Step 2: Wait for a claim code, which starts with the letters ZR. It is sent within 2 working days.
Step 3: Write the claim code on the outside of the parcel.
Step 4: Send the parcel to the service centre for your region.
Repairs usually take 10 working days. Parcels without a claim code are returned unopened.`,
  },
  updates: {
    title: "8. POLICY UPDATES",
    text: `Update dated 1 January 2025: For all Falcon X2 drones purchased on or after 1 January 2025, the battery warranty is increased from 12 months to 18 months. Drones bought before this date keep the old 12-month battery warranty. No other warranty has changed.`,
  },
  about: {
    title: "1. ABOUT THE COMPANY",
    text: `Zentara Robotics was founded in 2018 by Meera Iyer and Tobias Lang. Its head office is in Indore, and its manufacturing plant is in Coimbatore. The company makes small drones and warehouse robots. As of 2025 it employs 340 people.`,
  },
};

export const good = {
  label: "Question that worked well",
  question:
    "I live in Pune. I bought a Falcon X2 on 10 March 2025 and the battery stopped working in May 2026. Is it still under warranty, and where should I send it?",
  evidenceHeader: [
    "5 passages from Rag file test.txt, exactly as given to the model.",
    "Used in the answer (4), Read but not used (1)",
  ],
  passages: [
    { ...P.products, used: false },
    { ...P.warranty, used: true },
    {
      ...P.centres,
      used: true,
      mark: "West region (Maharashtra, Gujarat, Goa): Nagpur service centre.",
    },
    { ...P.claim, used: true },
    {
      ...P.updates,
      used: true,
      mark: "For all Falcon X2 drones purchased on or after 1 January 2025, the battery warranty is increased from 12 months to 18 months.",
    },
  ],
  answer: `Based on the information provided in the documents, your Falcon X2 is still under warranty for the battery. The battery warranty for Falcon X2 drones purchased on or after January 1, 2025, is 18 months from the date of purchase. Since you bought your drone on March 10, 2025, and the battery stopped working in May 2026, it is covered under the warranty.

To make a warranty claim, you should follow these steps:
1. Raise a ticket on the support portal and attach the purchase invoice.
2. Wait for a claim code, which starts with the letters ZR. It is sent within 2 working days.
3. Write the claim code on the outside of the parcel.
4. Send the parcel to the service centre for your region. For customers in the West region (which includes Pune), the service centre is in Nagpur.

Source: Rag file test.txt, sections 3 and 8.`,
  judgment: `The answer was right. The 18-month battery warranty is correct because of section 8, which says it's for Falcon X2 bought on or after 1 Jan 2025. I bought mine on 10 March 2025, so it's covered till around Sept 2026, and it stopped working in May 2026. Nagpur is also right because section 4 shows it's for the West region (Pune is in Maharashtra), and the claim steps match section 5. Only small mistake is the source line, it says just sections 3 and 8 but it used 4 and 5 also. But this can be solved with a little tweak.`,
  shots: [
    { src: "shots/falcon-chat.png", alt: "Querywise chat: the Falcon X2 warranty question and its answer" },
  ],
};

export const poor = {
  label: "Question that fell short",
  question: "I live in Kolkata. Where do I send my drone for repair?",
  evidenceHeader: [
    "5 passages from Rag file test.txt, exactly as given to the model.",
    "Used in the answer (1), Read but not used (4)",
  ],
  passages: [
    { ...P.about, used: false },
    { ...P.products, used: false },
    { ...P.warranty, used: false },
    {
      ...P.centres,
      used: true,
      mark: "South region (Tamil Nadu, Karnataka, Kerala, Telangana): Coimbatore service centre.",
    },
    { ...P.updates, used: false },
  ],
  answer: `Based on the information provided, you should send your drone for repair to the Coimbatore service centre, as it covers the South region which includes Kolkata.

Source: Rag file test.txt, sections 4. SERVICE CENTRES`,
  judgment: `The Kolkata answer was wrong. Section 4 is the only passage about service centres, and it lists just Tamil Nadu, Karnataka, Kerala and Telangana under the South region. Kolkata and West Bengal don't appear there or in any of the other four passages, so the claim that Kolkata is in the South didn't come from the file. The model made it up and still cited section 4. It did get Coimbatore right as the South centre, but that doesn't help here. It should have said the document doesn't say where to send a drone from Kolkata. The right passage was retrieved, so the problem is in the answering, and this can be solved with a little tweak in the prompt.`,
  shots: [
    { src: "shots/kolkata-wrong-answer.png", alt: "Querywise: the original Kolkata answer, which wrongly places Kolkata in the South region, with the retrieved passages" },
  ],
};

// The four sentences below are the brief's own sentences, in order.
export const investigateSteps = [
  "Where do you think it first went wrong?",
  "Show the observation that led you there.",
  "Describe the first experiment you would run and what result would make you reconsider.",
  "If you already tried a fix, tell us what changed and what still fails.",
];

export const investigate = {
  heading: "Investigate the weaker answer",
  prompt:
    "Where do you think it first went wrong? Show the observation that led you there. Describe the first experiment you would run and what result would make you reconsider. If you already tried a fix, tell us what changed and what still fails.",
  parts: [
    `I think it first went wrong at the model's reasoning step. Retrieval worked, because the service centre passage (section 4) was given to the model, and it clearly lists the states for each region. Kolkata and West Bengal aren't in any of them. The model still put Kolkata in the South region and picked Coimbatore, when it should have said the document doesn't cover it.`,
    `I saw it in the retrieved text. The passage from section 4 says: "South region (Tamil Nadu, Karnataka, Kerala, Telangana): Coimbatore service centre." Kolkata and West Bengal are not listed there, or in any of the other four passages. But the answer said the South region "includes Kolkata" and cited section 4 for it. The right passage was given to the model and it doesn't support that claim, so the mistake happened when the model was working out the answer, not while retrieving.`,
    `First, I would test the model on its own, outside Querywise. I'd give it the same five passages, the same prompt and the same Kolkata question, and ask it 5 times. This way retrieval is out of the picture and I'm only checking the model. If it still says Kolkata is in the South, then I was right and the model's reasoning is the problem. But if it says "the document doesn't cover Kolkata" all 5 times, I'd change my mind. That would mean the model can get it right, and something in how Querywise sends the passages or prompt to it is causing the mistake.`,
    `Yes, I tried to fix it, in two ways. My document says nothing about Kolkata, but the AI still made up "Kolkata is in the South region, so send it to Coimbatore". First I just told the AI not to guess, but it ignored me and gave the same wrong answer every time. So I fixed it in the code: the app now checks whether the city in your question appears anywhere in the document text it found, and if not, it tells the AI to say the document doesn't mention it instead of guessing. Now it says "The documents do not mention Kolkata specifically" and lists the regions it does have. It isn't perfect yet, because it now also says "not mentioned" for Bengaluru even though the document lists Karnataka.`,
  ],
  shot: {
    src: "shots/kolkata-after-fix.png",
    alt: "Querywise: the Kolkata question after the fix",
  },
};

export const submit = {
  heading: "What to submit",
  prompt:
    "Private projects are welcome. Redact confidential details or recreate the behavior with sample data and tell us which parts you recreated.",
  answer: `Querywise is my personal project, and the functionality and implementation of the project are real. The only thing I created specifically for testing was the document named "Rag file test.txt". I prepared that document with detailed and somewhat complex information to properly evaluate how well the RAG system retrieves relevant content and answers questions.

No private information was hidden or redacted.`,
};
