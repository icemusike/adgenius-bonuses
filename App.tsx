import React, { useState } from 'react';
import type { Bonus } from './types';
import BonusItem from './components/BonusItem';

const logoUrl = `https://adgeniusai.io/images/adsgenius_logo_light.png`;

const bonuses: Bonus[] = [
  {
    category: "THE BUSINESS BLUEPRINTS",
    title: '"First Client in 7 Days" Roadmap',
    features: [
      "Day-by-day action plan",
      "Email templates that get responses",
      "Outreach scripts that close clients",
      "Sample portfolio guide"
    ],
    detailedContent: [
      {
        title: "Interactive 7-Day Plan",
        type: 'checklist',
        items: [
          { text: "Day 1: Foundation & Preparation", subtext: "Set yourself up for success. A strong foundation makes the rest of the week easy." },
          { text: "Finalize your high-impact service package & pricing." },
          { text: "Define your Ideal Client Profile (ICP). Who do you serve?" },
          { text: "Create a 1-page sample portfolio (see our guide for examples)." },
          { text: "Set up a professional email address (e.g., yourname@youragency.com)." },
          { text: "Day 2: Prospecting & List Building", subtext: "Find your future clients. Quality over quantity is key." },
          { text: "Build a hyper-targeted list of 50 local businesses using the Prospect Finding System." },
          { text: "Find the direct contact info (email, name) for the key decision-maker for at least 20 prospects." },
          { text: "Qualify each prospect against your ICP checklist." },
          { text: "Day 3: The First Outreach Wave", subtext: "Make first contact. Personalization is your secret weapon." },
          { text: "Warm up your new email address by sending a few emails to friends." },
          { text: "Send personalized cold emails to your first 20 prospects (use Template #1)." },
          { text: "Set up a simple spreadsheet to track sends, opens, and replies." },
          { text: "Day 4: Follow-Up & Engagement", subtext: "The fortune is in the follow-up. Stay top-of-mind." },
          { text: "Send a follow-up email (Template #2) to prospects who haven't replied." },
          { text: "Reply promptly to any responses and aim to book a discovery call." },
          { text: "Engage with your prospects on social media (like a post, leave a thoughtful comment)." },
          { text: "Day 5: Second Outreach & Pipeline Nurture", subtext: "Build momentum and keep your pipeline full." },
          { text: "Send personalized cold emails to the next 20 prospects on your list." },
          { text: "Handle objections and questions from the first wave using the Objection Handling Scripts." },
          { text: "Send a 'Value Bomb' email (Template #3) to any 'maybe later' prospects." },
          { text: "Day 6: Closing & Discovery Calls", subtext: "Turn interested leads into paying clients." },
          { text: "Conduct 1-2 discovery calls with your most promising leads." },
          { text: "Use the Closing Script to confidently present your offer and its value." },
          { text: "Listen more than you talk. Understand their pain points deeply." },
          { text: "Day 7: Sign, Onboard & Celebrate!", subtext: "You did it! Welcome your new client." },
          { text: "Send a professional proposal and invoice to a client who has verbally agreed." },
          { text: "Use the Client Operations Kit to seamlessly onboard your first paying client." },
          { text: "Celebrate your win! You've earned it." },
        ]
      },
      {
        title: "Email Templates",
        type: 'template',
        items: [
          {
            title: "Template #1: The Personalized Cold Email",
            subject: "Idea for [Business Name]",
            body: "Hi [First Name],\n\nMy name is [Your Name], and I help [Business Type, e.g., local med spas] attract more high-value clients with AI-driven advertising strategies.\n\nI was just looking at your [mention something specific and genuine, e.g., Instagram page, website] and was impressed by [specific compliment].\n\nI have one specific idea that could help you get another 15-20 paying customers next month without relying on foot traffic.\n\nAre you the right person to discuss this with? If so, are you open to a brief 10-minute chat next week to explore if it's a fit?\n\nBest,\n[Your Name]"
          },
          {
            title: "Template #2: The Simple Follow-Up",
            subject: "Re: Idea for [Business Name]",
            body: "Hi [First Name],\n\nI know you're incredibly busy running [Business Name], so I wanted to quickly bring this back to the top of your inbox.\n\nThe advertising idea I mentioned is something you can implement quickly to see a tangible result in new customer appointments.\n\nIs this something you're interested in hearing more about?\n\nBest,\n[Your Name]"
          },
           {
            title: "Template #3: The 'Value Bomb' Follow-Up",
            subject: "A quick thought for [Business Name]",
            body: "Hi [First Name],\n\nI was thinking more about your business and wanted to share a quick tip, no strings attached.\n\nI noticed [mention a small, specific opportunity, e.g., 'your Google Business Profile could use a few more recent reviews to boost your map ranking']. A simple way to get more is to send a direct link to past customers asking for feedback.\n\nHope this helps! If you're ever looking to get more strategic with your client acquisition, my door is always open.\n\nBest,\n[Your Name]"
          }
        ]
      },
      {
        title: "Outreach Scripts",
        type: 'template',
        items: [
           {
            title: "Cold Call Opener (To The Point)",
            body: "\"Hi [First Name], my name's [Your Name]. I know this call is out of the blue, so I'll be brief.\n\nI run an ad agency that specializes in helping [Their Industry] and I have a specific idea that's working really well for my clients to book more appointments right now. \n\nI know I can't explain it properly in 30 seconds, but would you be against the idea of me sending you a quick email with the details?\""
          },
          {
            title: "Gatekeeper Script (Receptionist/Assistant)",
            body: "\"Hi there, I'm hoping you can help me. My name is [Your Name]. I have some information regarding digital advertising that I need to send over to the person who handles marketing for [Business Name]. Would that be [Owner's Name], or someone else? And what would be the best email address to send that to?\""
          },
          {
            title: "Closing Language (On a Call)",
            body: "\"Based on everything you've shared, it's clear that your main challenge is [Their #1 Problem]. The [Your Package Name] package is designed specifically to solve that by delivering [The #1 Result]. \n\nThe investment for this is [Your Price] per month. Given that you're aiming to achieve [Their Goal], this is a direct path to get you there.\n\nHow does that sound to you?\""
          }
        ]
      }
    ]
  },
  {
    category: "THE BUSINESS BLUEPRINTS",
    title: "Prospect Finding System",
    features: [
      "How to build a list of 50 businesses in 50 minutes",
      "Qualifying checklist",
      "Contact info discovery methods"
    ],
    detailedContent: [
      {
        title: "Local Business Finder",
        type: 'tool',
        toolName: 'LocalBusinessFinder',
      },
      {
        title: "50 in 50 Plan",
        type: 'checklist',
        items: [
          { text: "Minutes 1-10: Niche & Location", subtext: "Choose ONE business type in ONE city. Focus is key." },
          { text: "Action: Decide on your niche (e.g., 'dentists', 'roofers')." },
          { text: "Action: Decide on your location (e.g., 'Miami', 'Dallas')." },
          { text: "Action: Use the Local Business Finder to get an initial feel for the market." },
          { text: "Minutes 11-30: Google Maps Mining", subtext: "Build the foundation of your prospect list." },
          { text: "Action: Search '[Niche] in [City]' on Google Maps." },
          { text: "Action: Open a spreadsheet with columns: Business Name, Website, Phone Number." },
          { text: "Action: Log 30-40 prospects. Skip major franchises." },
          { text: "Minutes 31-50: Social Media Search", subtext: "Find hidden gems and businesses active on social." },
          { text: "Action: Search Instagram/Facebook for #[city][niche] (e.g., #nycdentist)." },
          { text: "Action: Look for businesses posting but getting low engagement." },
          { text: "Action: Add the best fits to your list until you reach 50 total prospects." },
        ]
      },
      {
        title: "Qualifying Checklist",
        type: 'checklist',
        items: [
          { text: "Run each prospect through this checklist. You need at least 3 'Yes' answers to proceed.", subtext: "This ensures you're targeting businesses that are ready for your services."},
          { text: "Are they a local service-based business (not e-commerce)?" },
          { text: "Do they have a professional-looking website?"},
          { text: "Are they already spending money on advertising (Google/Facebook Ads)?"},
          { text: "Is their social media presence inconsistent or getting low engagement?"},
          { text: "Do they have positive reviews, indicating a good service people want?"},
        ]
      },
      {
        title: "Discovery Methods",
        type: 'template',
        items: [
          { title: "Method 1: The Website", body: "The easiest place to start. Look for an 'Our Team', 'About Us', or 'Contact' page. Decision-makers often list their direct contact info here." },
          { title: "Method 2: LinkedIn", body: "Search for the '[Business Name]' on LinkedIn and go to the 'People' tab. Look for titles like 'Owner', 'Founder', 'CEO', or 'Marketing Manager'. This is the most reliable method." },
          { title: "Method 3: Hunter.io", body: "A powerful tool that can often find email addresses associated with a business domain. They have a free plan to get you started." },
        ]
      },
      {
        title: "Email Permutator",
        type: 'contact_tool',
      }
    ]
  },
    {
    category: "THE BUSINESS BLUEPRINTS",
    title: "Client Operations Kit",
    features: [
      "Onboarding templates",
      "Brief questionnaire",
      "Delivery system",
      "Terms of service",
      "Payment setup"
    ],
    detailedContent: [
        {
            title: "Onboarding Flow",
            type: 'checklist',
            items: [
                { text: "Step 1: Agreement & Invoice", subtext: "Secure the commitment." },
                { text: "Send the proposal or service agreement for digital signature." },
                { text: "Once signed, immediately send the first invoice." },
                { text: "Step 2: The Welcome Email", subtext: "Make a great first impression after payment." },
                { text: "Send the 'Welcome Aboard' email (see template)." },
                { text: "Confirm payment is received and express excitement." },
                { text: "Step 3: Information Gathering", subtext: "Get everything you need to succeed." },
                { text: "Direct them to complete the Client Questionnaire & Branding Guidelines." },
                { text: "Request access to their ad accounts, social media pages, etc." },
                { text: "Step 4: Kickoff Call", subtext: "Align on strategy and next steps." },
                { text: "Schedule a 30-minute kickoff call." },
                { text: "Review their questionnaire answers and confirm campaign goals." },
                { text: "Set clear expectations for communication and reporting." },
                { text: "Step 5: Internal Setup", subtext: "Organize the project on your end." },
                { text: "Create a shared folder (e.g., Google Drive) for all client assets." },
                { text: "Set up the project in your project management tool (e.g., Trello, Asana)." },
            ]
        },
        {
            title: "Welcome Email",
            type: 'template',
            items: [{
              title: "Welcome Aboard! - Ready-to-Send Email",
              subject: "Welcome to [Your Agency Name]! Next Steps...",
              body: `Hi [Client Name],\n\nWelcome to the team! I'm thrilled to confirm we've received your first payment and we're officially ready to get started.\n\nOur primary goal is to help you achieve [Their Main Goal] and we're excited to help you get there.\n\nTo ensure a smooth start, here are the next two simple steps:\n\n1. Please complete our Client Questionnaire at your earliest convenience. This will give us the vital information we need to craft a winning strategy. [Link to your form]\n\n2. Let's schedule our official Kickoff Call. Please use this link to book a 30-minute slot that works for you: [Your Calendar Link]\n\nOnce the questionnaire is complete, we'll also need access to [e.g., your Facebook Business Manager].\n\nLooking forward to working together!\n\nBest,\n[Your Name]`
            }]
        },
        {
            title: "Client Questionnaire",
            type: 'template',
            items: [{
              title: "Client Intake Form",
              body: `Send this to your new client to gather essential info:\n
- Business Details:\n  - What is your official business name, address, and website?\n
- Target Audience:\n  - Describe your ideal customer in detail (age, gender, location, interests, pain points).\n
- Main Goals:\n  - What is the #1 goal for this campaign? (e.g., book appointments, sell a specific product).\n  - How do you define a 'win' for this project?\n
- Offers & Messaging:\n  - What specific offer/discount do you want to promote?\n  - Are there any key selling points or phrases you always use?\n
- Brand & Assets:\n  - Please provide a link to your logo, brand colors, and any photos/videos we can use.\n
- Past Experiences:\n  - What has worked (or not worked) with your advertising in the past?\n  - Who are your top 3 competitors?`
            }]
        },
        {
            title: "Branding Guidelines",
            type: 'template',
            items: [{
              title: "Brand Identity Intake",
              body: `Please provide your branding information so we can perfectly match your company's visual identity.\n
- Logo Usage:\n  - Please attach your primary logo in high resolution (e.g., .SVG, .PNG).\n  - Are there any rules for using your logo? (e.g., minimum size, clear space).\n
- Brand Colors:\n  - Primary Color (HEX/RGB): [e.g., #FF6B00]\n  - Secondary Color (HEX/RGB): [e.g., #2D3748]\n  - Accent Color (HEX/RGB): [e.g., #F7FAFC]\n
- Typography:\n  - Heading Font: [e.g., Montserrat Bold]\n  - Body/Paragraph Font: [e.g., Lato Regular]\n
- Tone of Voice:\n  - List 3-5 adjectives that describe your brand's voice (e.g., Professional, Friendly, Witty).\n  - Is there any language we should absolutely avoid?`
            }]
        },
        {
            title: "Terms of Service",
            type: 'clause_list',
            items: [
              {
                title: "Scope of Services",
                body: "Clearly defines what you WILL and WILL NOT do. Be specific. E.g., 'Services include creating and managing Facebook Ad campaigns, including copywriting and creative design. Services do NOT include social media profile management or email marketing.'"
              },
              {
                title: "Payment Terms",
                body: "State the monthly fee, due date (e.g., 'due on the 1st of each month'), and payment method. Include a late fee policy (e.g., 'A 5% late fee will be applied to payments more than 7 days overdue')."
              },
              {
                title: "Contract Term & Termination",
                body: "Define the contract length (e.g., 'This agreement is for a minimum of 3 months'). Specify the notice period required for cancellation from either party (e.g., 'A 30-day written notice is required to terminate this agreement')."
              },
              {
                title: "Client Responsibilities",
                body: "Outline what you need from the client to succeed. E.g., 'Client agrees to provide timely feedback on ad creatives (within 48 hours) and provide access to all necessary accounts and assets.'"
              },
              {
                title: "Confidentiality",
                body: "A standard clause where both parties agree to keep business information, trade secrets, and campaign data private."
              },
              {
                title: "Disclaimer of Guarantees",
                body: "Crucial for protection. State that you do not guarantee specific results. E.g., 'While we strive to achieve the best possible outcomes, we do not guarantee a specific number of leads, sales, or return on ad spend.'"
              }
            ]
        }
    ]
  },
  {
    category: "THE BUSINESS BLUEPRINTS",
    title: "Objection Handling Scripts",
    features: [
      "Pre-written responses to every objection",
      "Price anchoring techniques",
      "Closing language that works"
    ],
    detailedContent: [
      {
        title: "Price Objections",
        type: 'template',
        items: [
          {
            title: "Objection: \"It's too expensive.\"",
            body: "Response: \"I understand completely. 'Expensive' is a relative term. Could you help me understand what you're comparing it to? Often, when I hear that, it means I haven't done a good enough job of showing how this isn't a cost, but an investment. If I could show you how this service could generate $[3x Your Price] in new revenue, would the $[Your Price] fee then seem more reasonable?\""
          },
          {
            title: "Objection: \"I don't have the budget right now.\"",
            body: "Response: \"That's a fair point, and timing is everything. A lot of my best clients felt the same way before we started. What they found was that the cost of *not* acting and letting competitors attract their ideal customers was far greater. Can we explore what a potential return on this investment would look like for your business? Sometimes seeing the numbers makes the budget decision clearer.\""
          }
        ]
      }
    ]
  }
];

const App: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
       <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" 
        style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')"}}
      ></div>
      <div className="relative container mx-auto px-4 py-12 sm:py-20">
        <header className="text-center mb-12">
           <img src={logoUrl} alt="AdGenius AI Logo" className="w-48 mx-auto mb-4" />
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-100 mb-2 tracking-tight">
            Claim Your <span className="text-orange-400">Exclusive Bonuses</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            These blueprints, tools, and templates are designed to get you from zero to your first paying client in record time.
          </p>
        </header>

        <main className="max-w-4xl mx-auto space-y-4">
          {bonuses.map((bonus, index) => (
            <BonusItem
              key={index}
              bonus={bonus}
              index={index}
              isOpen={openIndex === index}
              onToggle={handleToggle}
            />
          ))}
        </main>
      </div>
    </div>
  );
};

export default App;