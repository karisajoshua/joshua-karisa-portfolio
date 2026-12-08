export type SnippetLesson = {
  title: string;
  label: string;
  heading: string;
  intro: string;
  steps?: string[];
  task?: string;
  answer?: string;
  callout?: { label: string; text: string };
  simulation?: boolean;
};
export type CourseSnippet = {
  brand: string;
  title: string;
  module: string;
  label: string;
  note: string;
  lessons: SnippetLesson[];
};

export const courseSnippets: Record<string, CourseSnippet> = {
  barakaz: {
    brand: "barakaz / vendor academy",
    title: "Your first product listing",
    module: "PRODUCT LISTING ESSENTIALS",
    label: "Public guide · Adapted lesson preview",
    note: "A lesson-format adaptation of the public Vendor Academy guide. Open the original guide below to see the live documentation.",
    lessons: [
      {
        title: "Before you begin",
        label: "Preparation",
        heading: "Start with the right details.",
        intro:
          "A complete product record makes the listing process easier. Gather the essentials before opening the form.",
        steps: [
          "A product title, accurate description and category.",
          "Your CAD price, available stock and clear product photographs.",
          "Package dimensions measured with the item packed for shipping.",
        ],
        callout: {
          label: "A useful distinction",
          text: "Measure the packaged item, rather than the bare product. Shipping quotes depend on the parcel that will actually travel.",
        },
      },
      {
        title: "Build the listing",
        label: "Walkthrough",
        heading: "One listing. Six clear steps.",
        intro:
          "Follow the sequence, then check the result in both the vendor screen and the customer-facing listing.",
        steps: [
          "Choose the most specific appropriate category.",
          "Add the product name, description and useful key features.",
          "Set the CAD price, stock and shipping details.",
          "Upload accurate photographs and relevant media.",
          "Review any variant combinations, images and stock.",
          "Submit, then verify the published product record.",
        ],
      },
      {
        title: "Check before submitting",
        label: "Quality check",
        heading: "Catch the details that matter.",
        intro: "Use this final check before submitting or retrying a listing.",
        task: "A submission stops partway through. Should you immediately submit the same product again?",
        answer:
          "First check whether a product record already exists. Review it before retrying to avoid creating a duplicate listing.",
        callout: {
          label: "Final review",
          text: "Check category, CAD price, stock, package measurements, variant images and shipping origin.",
        },
      },
    ],
  },
  shazmeen: {
    brand: "SHAZMEEN BANK / LEARNING",
    title: "Recognising the push–pull pattern",
    module: "SAMPLE MODULE / ATTACHMENT PATTERNS",
    label: "Player reconstruction · Original sample lesson",
    note: "A reconstruction of the source-reviewed course player. These original sample lessons draw on the public catalogue’s topic; they are not Shazmeen Bank’s enrolled lessons or videos.",
    lessons: [
      {
        title: "Recognise the pattern",
        label: "Notice",
        heading: "What happens when one reaches and the other pulls away?",
        intro: "Imagine one person asks for reassurance while the other asks for space. Look at the sequence rather than assigning either person a label.",
        steps: ["Name what each person did, without guessing why.", "Consider what reassurance or space might mean to each person.", "Notice where the conversation could slow down."],
        callout: {label: "Workbook prompt", text: "Write one observation and one assumption. How could you check the assumption without treating it as a fact?"},
      },
      {
        title: "Practise a clear request",
        label: "Practise",
        heading: "Ask for what you need without guessing their intent.",
        intro: "Try turning a criticism into a specific request the other person can respond to.",
        task: "How could you rephrase “You always disappear when things get difficult”?",
        answer: "I noticed we paused the conversation. Could we agree on a time to come back to it?",
        callout: {label: "Workbook prompt", text: "Write your own version using one observation, one need and one specific request."},
      },
      {
        title: "Reflect on a response",
        label: "Reflect",
        heading: "Choose one thing to try next time.",
        intro: "Look back at the example conversation. Pick one small response you could practise rather than trying to change the whole exchange.",
        steps: ["What did you notice first?", "What could you say instead of guessing how the other person felt?", "How would you tell whether your request was understood?"],
        callout: {label: "Workbook prompt", text: "Write one sentence you could use to pause and revisit a conversation."},
      },
    ],
  },
  zest: {
    brand: "WORKPLACE LEARNING / DEMONSTRATION",
    title: "Handle an access request",
    module: "SERVICE DESK ESSENTIALS",
    label: "Original interactive course sample",
    note: "An original portfolio demonstration with a fictional service desk. This is not a capture of Zest’s internal systems or delivered client training.",
    lessons: [
      {
        title: "Read the request",
        label: "Briefing",
        heading: "Three decisions. One clear handover.",
        intro:
          "Sam cannot sign in to an existing account. No security incident is reported, and the rest of the team can continue working.",
        steps: [
          "Identify what kind of request this is.",
          "Set a priority that matches the situation.",
          "Assign it to the team responsible for helping.",
        ],
        callout: {
          label: "What comes next",
          text: "Watch a worked example, try with step-by-step support, then make the three decisions independently.",
        },
      },
      {
        title: "Watch, try, then test",
        label: "Software practice",
        heading: "Practise the complete task.",
        intro:
          "Move from a worked example to independent practice in the workspace below.",
        simulation: true,
      },
    ],
  },
  sstc: {
    brand: "SSTC / DIGITAL SKILLS",
    title: "Create with a clear purpose",
    module: "DRAFT MODULE / YOUR FIRST PROJECT",
    label: "In development · Draft learner view",
    note: "A working preview of draft digital-skills lessons. The programme and course materials are still in development.",
    lessons: [
      {
        title: "Start with a brief",
        label: "Draft lesson 01",
        heading: "A good project starts with a clear brief.",
        intro:
          "Imagine a small bakery wants more local customers to enquire about its weekend cake orders. You have been asked to create one social post using your smartphone.",
        task: "Before designing, decide: who is the post for, what should they do, and what will you create?",
        answer:
          "Audience: local customers planning a weekend celebration. Action: send an enquiry about cake orders. Deliverable: one readable social post with a clear enquiry prompt.",
        callout: {
          label: "Make it your own",
          text: "Write a three-line brief for a fictional small business: audience, intended action and deliverable. Ask someone else to explain your goal back to you.",
        },
      },
      {
        title: "Create the first draft",
        label: "Draft lesson 02",
        heading: "Give the message one job.",
        intro:
          "Use your brief to create a short post and one supporting visual. Work with the tools available on your smartphone.",
        steps: [
          "Write a clear message for your chosen audience.",
          "Create a visual that supports the message and stays readable on a small screen.",
          "If you use AI for ideas, check its claims and rewrite the result in your own voice.",
        ],
        callout: {
          label: "Your deliverable",
          text: "A draft post, a supporting visual and two sentences explaining your choices.",
        },
      },
      {
        title: "Review and improve",
        label: "Draft lesson 03",
        heading: "Make the next version better.",
        intro:
          "Compare your draft with the brief before sharing it. The aim is a useful piece of communication, not just an attractive image.",
        steps: [
          "Check the accuracy of names, claims and contact details.",
          "Review readability, contrast and image permissions.",
          "Ask whether the intended action is clear.",
          "Revise one thing and explain why it improves the work.",
        ],
        callout: {
          label: "Evidence of learning",
          text: "Keep the first draft, the revised asset and a short reflection explaining the change.",
        },
      },
    ],
  },
};
