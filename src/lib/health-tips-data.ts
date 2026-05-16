export interface HealthTip {
  slug: string;
  category: string;
  title: string;
  desc: string;
  author: string;
  readTime: string;
  img: string | null;
  content: string;
}

export const tips: HealthTip[] = [
  {
    slug: "medication-mistakes",
    category: "Medication Safety",
    title: "5 Common Medication Mistakes (and How to Avoid Them)",
    desc: "From skipping doses to mixing the wrong supplements, our pharmacists break down the most common errors patients make — and easy fixes.",
    author: "Dr. A. Williams, PharmD",
    readTime: "5 min read",
    img: "/image-3.webp",
    content: `
Taking medication correctly is essential for it to work and keep you healthy. Unfortunately, many common mistakes can make your treatment less effective or even cause harm. Here are five of the most frequent errors we see and how you can avoid them:

### 1. Skipping Doses
Consistency is key. Missing doses can cause the levels of medication in your bloodstream to drop, reducing its effectiveness. Set daily alarms or use a pill organizer to stay on track.

### 2. Ignoring Food Instructions
Some medications require a full stomach to prevent nausea or improve absorption, while others must be taken on an empty stomach. Always check the label or ask your pharmacist.

### 3. Mixing Supplements and Prescriptions
Natural doesn't always mean safe. St. John's Wort, for example, can interact dangerously with antidepressants and birth control. Always disclose all your supplements to your pharmacist.

### 4. Stopping Medication Too Early
Just because you feel better doesn't mean the infection is fully gone or your blood pressure is permanently fixed. Finish all antibiotics and consult your doctor before stopping chronic medications.

### 5. Improper Storage
Bathrooms are actually one of the worst places to store medication due to heat and humidity. Keep your prescriptions in a cool, dry place away from direct sunlight.
    `
  },
  {
    slug: "buying-supplements",
    category: "Vitamins",
    title: "What to Look for When Buying Supplements",
    desc: "Not all supplements are created equal. Learn how to read labels, spot red flags, and choose products that are actually third-party tested.",
    author: "Sarah Chen, PharmD",
    readTime: "4 min read",
    img: null,
    content: `
The supplement industry is surprisingly unregulated compared to prescription medications. This means what's on the label isn't always what's in the bottle. Here's a pharmacist's guide to choosing safely:

### 1. Look for Third-Party Testing
Keep an eye out for seals from independent organizations like USP (U.S. Pharmacopeia), NSF International, or ConsumerLab. These seals verify that the product actually contains the ingredients listed on the label without harmful contaminants.

### 2. Beware of Proprietary Blends
A "proprietary blend" lists the ingredients but not the exact amounts of each. This often means the manufacturer is using a tiny amount of the expensive, active ingredient and filling the rest with cheaper compounds.

### 3. Too Good to Be True Claims
If a supplement claims to "cure" a disease, help you lose 10 pounds in a week, or perform miracles, it's likely a scam. Supplements are meant to *supplement* a healthy lifestyle, not replace medical treatments.

### 4. Check the Expiration Date
Vitamins degrade over time. Always check the expiration date and avoid buying in massive bulk if you won't use them within a year.
    `
  },
  {
    slug: "managing-blood-sugar",
    category: "Diabetes",
    title: "Managing Blood Sugar: What Your Pharmacist Wants You to Know",
    desc: "Diet, exercise, and medication work together. Our pharmacists outline an evidence-based daily routine for better glucose control.",
    author: "Sarah Chen, PharmD",
    readTime: "7 min read",
    img: null,
    content: `
Managing blood sugar is a delicate balancing act, but with the right routine, it becomes second nature.

### The Role of Consistency
Taking your medication at the exact same time every day helps prevent spikes and crashes. If you take insulin, understanding the peak times of your specific type is crucial.

### Diet and Medication Timing
Some medications, like Metformin, are best taken with meals to reduce stomach upset. Others, like certain sulfonylureas, need to be taken 30 minutes before eating. Make sure you understand the relationship between your specific prescription and your meals.

### Keep a Log
Writing down your numbers—along with what you ate and your activity level—helps you and your doctor identify patterns. Bring this log to your pharmacy and doctor visits.
    `
  },
  {
    slug: "flu-season-prep",
    category: "Seasonal Health",
    title: "Your Flu Season Prep Guide: Vaccines, Vitamins & What Actually Works",
    desc: "Flu season preparation goes beyond the shot. Learn which supplements are evidence-backed and which are just hype.",
    author: "Marcus L., PharmD",
    readTime: "6 min read",
    img: null,
    content: `
Every year, the pharmacy aisles are flooded with "immune boosters." Here's what actually works.

### The Flu Shot is Your Best Defense
No vitamin or supplement can replace the targeted immunity provided by the annual flu vaccine. It reduces your risk of getting sick and significantly lowers the severity if you do catch the virus.

### Zinc
Evidence suggests that taking Zinc lozenges within 24 hours of the onset of cold symptoms can reduce the duration of the illness by a day or two.

### Vitamin C
While popular, massive doses of Vitamin C won't prevent a cold, though daily use might slightly shorten its duration.

### Rest and Hydration
The most underrated immune boosters are free: 7-9 hours of sleep and plenty of water. Your body cannot fight off viruses effectively if it is chronically exhausted.
    `
  },
  {
    slug: "blood-pressure-meds",
    category: "Heart Health",
    title: "Understanding Your Blood Pressure Medications",
    desc: "ACE inhibitors, beta-blockers, diuretics — your pharmacist explains what each class does, side effects to watch for, and tips for consistency.",
    author: "Dr. A. Williams, PharmD",
    readTime: "8 min read",
    img: null,
    content: `
Blood pressure medications are incredibly common, but they can be confusing. Here is a brief overview of the main types.

### Diuretics (Water Pills)
These help your body get rid of excess sodium and water, reducing the volume of blood your heart has to pump. *Tip: Take these in the morning to avoid nighttime bathroom trips.*

### ACE Inhibitors
Ending in "-pril" (like lisinopril), these relax blood vessels. *Side effect to watch: A persistent, dry cough. Let us know if this happens; we can switch you to a different class.*

### Beta-Blockers
These reduce your heart rate and the heart's output of blood. *Important: Never stop taking a beta-blocker abruptly, as it can cause a dangerous spike in heart rate.*
    `
  },
  {
    slug: "sleep-aids",
    category: "Sleep",
    title: "Sleep Aids: OTC vs. Prescription — Which Is Right for You?",
    desc: "Melatonin, diphenhydramine, trazodone — our pharmacists compare options and give honest guidance on what works for insomnia.",
    author: "Sarah Chen, PharmD",
    readTime: "5 min read",
    img: null,
    content: `
Struggling to sleep is incredibly frustrating, but throwing the wrong medication at the problem can sometimes make it worse.

### OTC Options
**Melatonin** is best for circadian rhythm issues (like jet lag or shift work). It tells your brain it's time to sleep, but it won't knock you out.
**Diphenhydramine (ZzzQuil, Benadryl)** works well occasionally but builds tolerance quickly and can leave you groggy the next day.

### Prescription Options
Medications like Trazodone or Ambien are for more severe, chronic insomnia. They require careful monitoring by a doctor, as some can be habit-forming or cause complex sleep behaviors.

### Sleep Hygiene First
No pill can overcome a bad sleep environment. Limit screens an hour before bed, keep the room cool, and cut off caffeine by early afternoon.
    `
  },
  {
    slug: "essential-supplements",
    category: "Nutrition",
    title: "The Only 4 Supplements Most Adults Actually Need",
    desc: "The supplement aisle is overwhelming. Our pharmacist cuts through the noise and identifies the four with the strongest evidence.",
    author: "Marcus L., PharmD",
    readTime: "4 min read",
    img: null,
    content: `
You don't need a cabinet full of expensive pills. For most healthy adults, these four cover the bases:

### 1. Vitamin D3
Most of us are deficient, especially in winter. It's crucial for bone health, immune function, and mood.

### 2. Omega-3 Fatty Acids (Fish Oil)
Excellent for cardiovascular health and reducing inflammation. Look for high levels of EPA and DHA on the label.

### 3. Magnesium
Important for muscle function, sleep, and stress reduction. Magnesium Glycinate is highly absorbable and gentle on the stomach.

### 4. A High-Quality Probiotic
A healthy gut microbiome impacts everything from your immune system to your mood. Look for a product with diverse strains and billions of CFUs.
    `
  }
];
