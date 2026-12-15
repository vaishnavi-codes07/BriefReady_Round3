export const demo = {
  message: 'Hey! I’m Maya, founder of Soft Orbit, a little streetwear label. We need a clean online shop for our next drop: around 25 products, with sizes and colours, card payments and shipping across India. Ideally we’d launch in about a month. Could you make it feel like our Instagram and keep it easy for us to update?',
  analysis: {
    title: 'Soft Orbit — Streetwear storefront',
    summary: 'A small clothing label needs a launch-ready storefront with a catalog it can manage itself.',
    findings: [
      { label: 'Online store', status: 'confirmed', detail: 'A storefront for about 25 items with size and colour variants.' },
      { label: 'Checkout and shipping', status: 'confirmed', detail: 'Card payments and domestic shipping across India.' },
      { label: 'Launch date', status: 'unclear', detail: '“About a month” gives a target, not a firm handover date.' },
      { label: 'Creative direction', status: 'unclear', detail: '“Like our Instagram” needs specific references and brand assets.' },
      { label: 'Budget and content', status: 'missing', detail: 'No budget or owner for product photos, descriptions, or policies is named.' },
    ],
    questions: [
      { id: 'q1', priority: 'high', text: 'What is the target launch date and when can we expect feedback?', reason: 'Sets the build and approval schedule.' },
      { id: 'q2', priority: 'high', text: 'What is your budget, and should it cover platform or payment fees?', reason: 'Separates the build from recurring costs.' },
      { id: 'q3', priority: 'high', text: 'Who is providing product photos, descriptions, and store policies?', reason: 'Missing assets can block launch.' },
      { id: 'q4', priority: 'medium', text: 'Do you already have a payment provider and shipping rates?', reason: 'Clarifies checkout and delivery setup.' },
      { id: 'q5', priority: 'medium', text: 'Which visual references and handover support would help most?', reason: 'Makes the creative direction and training concrete.' },
    ],
  },
  sampleAnswers: {
    q1: 'Launch in four weeks from kickoff. I can review each round within two business days.',
    q2: '₹65,000 for the build. We’ll pay Shopify and payment fees directly.',
    q3: 'I’ll provide photos, copy, and policies by the end of week one.',
    q4: 'Use Shopify’s compatible Razorpay integration (cards). India only, ₹99 flat shipping.',
    q5: 'Use our current lookbook and brand kit. A single video handover for managing products is enough.',
  },
  brief: {
    title: 'Soft Orbit — Streetwear storefront',
    summary: 'Design and launch a responsive Shopify storefront for Soft Orbit’s next streetwear drop, using the brand’s supplied assets and lookbook.',
    deliverables: ['Shopify theme setup with home, collection, product, cart and checkout flows', 'Catalog of up to 25 products with size and colour variants', 'Razorpay card payments and ₹99 flat-rate shipping within India', 'One video handover covering product and inventory updates'],
    timeline: 'Four weeks from kickoff; assets due end of week one and client approvals within two business days.',
    budget: '₹65,000 for the build. Client pays platform and transaction fees separately.',
    acceptance: ['Test order succeeds from product selection through payment and domestic shipping.', 'Client can update products and inventory after the handover.'],
    openItems: [],
  },
  plan: {
    milestones: [
      { phase: 'Week 1 · Find the fit', title: 'Assets and storefront direction', description: 'Collect brand assets, policies and product content. Agree on the catalog structure, theme direction and launch checklist.', estimate: '1 week' },
      { phase: 'Week 2 · Build', title: 'Theme and product catalog', description: 'Style the storefront, add up to 25 products and configure size and colour variants.', estimate: '1 week' },
      { phase: 'Week 3 · Connect', title: 'Checkout and shipping', description: 'Connect the approved card payment integration, set domestic flat-rate shipping and test the purchase flow.', estimate: '1 week' },
      { phase: 'Week 4 · Launch', title: 'QA and handover', description: 'Review mobile and desktop flows, resolve launch blockers, publish the approved storefront and record the training.', estimate: '1 week' },
    ],
    exclusions: ['International shipping', 'Mobile apps and loyalty programs', 'Photography, photo editing and copywriting', 'Ongoing store maintenance after handover'],
    boundaries: ['Maximum 25 launch products', 'Client supplies final assets by the end of week one', 'Client approves each review within two business days', 'Third-party subscriptions and transaction fees are paid by the client'],
  },
  comparisonInput: 'The drop is coming together! Can customers still choose sizes at checkout? Also could we add a rewards programme for repeat buyers and make the whole shopping experience smoother before launch?',
  comparison: {
    summary: 'One request is already covered, one is extra, and one needs a clearer definition.',
    items: [
      { requirement: 'Customers can buy their chosen size', status: 'included', reason: 'Size selection is part of the agreed product variant flow; customers select the variant before paying.', reference: 'Catalog with size and colour variants' },
      { requirement: 'Rewards programme for repeat buyers', status: 'new', reason: 'Loyalty introduces new rules, software and testing and is explicitly excluded.', reference: 'Not included: loyalty programs' },
      { requirement: 'Make shopping feel smoother', status: 'uncertain', reason: 'This could mean fixing an agreed checkout bug or redesigning part of the flow. Ask which step is failing and what outcome is expected.', reference: 'Agreed cart and checkout flows; no specific redesign defined' },
    ],
  },
};
