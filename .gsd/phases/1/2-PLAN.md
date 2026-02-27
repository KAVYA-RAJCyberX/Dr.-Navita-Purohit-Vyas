---
phase: 1
plan: 2
wave: 1
depends_on: []
files_modified:
  - src/data/services.ts
autonomous: true

must_haves:
  truths:
    - "src/data/services.ts exports a SERVICE_LIST array of 16 Service objects"
    - "Each service has: slug, name, shortDescription, fullDescription, benefits[], image, seoTitle, seoDescription, keywords[]"
    - "All 16 slugs are unique, lowercase, hyphenated strings"
  artifacts:
    - "src/data/services.ts"
---

# Plan 1.2: Services Data Layer

<objective>
Create the single source of truth for all 16 services. This file drives the
ServicesSection card grid, the dynamic /services/:slug route, AND the SEO
metadata for each service detail page. All other phases that touch services
read from this file only.

Purpose: Centralises service data so that adding or editing a service requires
changing exactly one file.

Output: src/data/services.ts with full TypeScript interface and 16 populated entries.
</objective>

<context>
Load for context:
- .gsd/SPEC.md
- src/components/ServicesSection.tsx  (has all 16 names, images, shortDescriptions)
</context>

<tasks>

<task type="auto">
  <name>Create src/data/services.ts with Service interface and all 16 entries</name>
  <files>src/data/services.ts</files>
  <action>
    Create the file with this exact TypeScript interface and all 16 service entries.
    Use the existing names, images, and shortDescriptions from ServicesSection.tsx.
    fullDescription and benefits are placeholder content (will be replaced by user).
    seoTitle, seoDescription, and keywords must be populated for SEO — derive them
    from the service name and pain management context.

    ```typescript
    export interface Service {
      slug: string;
      name: string;
      shortDescription: string;
      fullDescription: string;
      benefits: string[];
      image: string;
      seoTitle: string;
      seoDescription: string;
      keywords: string[];
    }

    export const SERVICE_LIST: Service[] = [
      {
        slug: "post-stroke-shoulder-pain",
        name: "Post-Stroke Shoulder Pain",
        shortDescription: "Specialized treatment for shoulder pain following stroke, improving mobility and reducing discomfort.",
        fullDescription: "Post-stroke shoulder pain is a common complication that can significantly impair recovery and quality of life. Dr. Navita Purohit Vyas offers evidence-based interventions including nerve blocks, ultrasound-guided injections, and targeted physiotherapy protocols to reduce pain and restore shoulder function in stroke survivors. [Content to be updated by Dr. Navita]",
        benefits: [
          "Reduction in shoulder pain severity",
          "Improved range of motion and mobility",
          "Faster rehabilitation and independence",
          "Personalised, evidence-based treatment plan",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10870_CID_918.png",
        seoTitle: "Post-Stroke Shoulder Pain Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Expert treatment for shoulder pain after stroke at Kokilaben Hospital, Mumbai. Dr. Navita Purohit Vyas specialises in post-stroke pain relief. Book now.",
        keywords: ["post stroke shoulder pain mumbai", "stroke shoulder pain specialist", "dr navita purohit vyas"],
      },
      {
        slug: "spasticity-management",
        name: "Spasticity Management",
        shortDescription: "Expert management of muscle stiffness and spasms through targeted interventions.",
        fullDescription: "Spasticity — involuntary muscle stiffness and spasms — is a debilitating condition often seen after stroke, brain injury, or spinal cord injury. Dr. Navita provides comprehensive spasticity management including Botulinum toxin injections, intrathecal baclofen therapy assessment, and physical rehabilitation. [Content to be updated by Dr. Navita]",
        benefits: [
          "Reduced muscle stiffness and spasms",
          "Improved mobility and daily function",
          "Coordinated multi-disciplinary approach",
          "Long-term management planning",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10869_CID_918.png",
        seoTitle: "Spasticity Management in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Advanced spasticity treatment including Botulinum toxin injections in Mumbai. Expert care by Dr. Navita Purohit Vyas. Book a consultation today.",
        keywords: ["spasticity treatment mumbai", "muscle stiffness specialist mumbai", "botox for spasticity mumbai"],
      },
      {
        slug: "cancer-pain",
        name: "Cancer Pain",
        shortDescription: "Comprehensive pain relief for cancer patients, enhancing quality of life during treatment.",
        fullDescription: "Cancer pain is complex and requires a highly individualized approach. Dr. Navita Purohit Vyas offers comprehensive pain management for oncology patients including opioid therapy optimisation, nerve blocks, epidural analgesia, and palliative interventions to maximise comfort and quality of life throughout the cancer journey. [Content to be updated by Dr. Navita]",
        benefits: [
          "Evidence-based cancer pain protocols",
          "Improved comfort during treatment",
          "Coordination with oncology team",
          "Compassionate, patient-centred care",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10868_CID_918.png",
        seoTitle: "Cancer Pain Management in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Specialised cancer pain relief at Kokilaben Hospital, Mumbai. Dr. Navita Purohit Vyas provides compassionate, evidence-based cancer pain management.",
        keywords: ["cancer pain management mumbai", "palliative pain relief mumbai", "cancer pain specialist andheri"],
      },
      {
        slug: "usg-guided-pain-management",
        name: "USG-Guided Pain Management",
        shortDescription: "Precise, radiation-free ultrasound-guided interventional procedures for accurate pain relief.",
        fullDescription: "Ultrasound-guided pain management uses real-time imaging to place injections with pinpoint accuracy, improving outcomes and reducing risk. Dr. Navita Purohit Vyas has performed over 10,000 ultrasound-guided procedures. This radiation-free technique enables precise nerve blocks, joint injections, and soft tissue treatments. [Content to be updated by Dr. Navita]",
        benefits: [
          "Radiation-free, real-time precision",
          "Higher accuracy than landmark-guided techniques",
          "Reduced risk of complications",
          "Suitable for a wide range of pain conditions",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10295_CID_918_Ultrasound-Guided%20Interventional%20Pain%20Management.png",
        seoTitle: "Ultrasound-Guided Pain Management in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Precision USG-guided nerve blocks and pain injections at Kokilaben Hospital. 10,000+ procedures by Dr. Navita Purohit Vyas. Book your consultation.",
        keywords: ["ultrasound guided pain management mumbai", "usg guided nerve block mumbai", "interventional pain management andheri"],
      },
      {
        slug: "regenerative-medicine-prp",
        name: "Regenerative Medicine (PRP)",
        shortDescription: "Platelet-Rich Plasma therapy to stimulate natural healing and tissue regeneration.",
        fullDescription: "Platelet-Rich Plasma (PRP) therapy harnesses the healing power of your own blood to repair damaged tissue. Dr. Navita Purohit Vyas has administered over 4,000 PRP injections for conditions including joint pain, tendon injuries, and spine conditions. PRP is minimally invasive and uses your body's own growth factors. [Content to be updated by Dr. Navita]",
        benefits: [
          "Uses your own natural healing factors",
          "Minimally invasive, no general anaesthesia",
          "4,000+ procedures by Dr. Navita",
          "Effective for joints, tendons, and spine",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10296_CID_918.png",
        seoTitle: "PRP Therapy in Mumbai | Regenerative Medicine | Dr. Navita Purohit Vyas",
        seoDescription: "Platelet-Rich Plasma (PRP) therapy for joint, tendon, and spine pain in Mumbai. Over 4,000 PRP injections by Dr. Navita Purohit Vyas. Book now.",
        keywords: ["prp therapy mumbai", "platelet rich plasma injection mumbai", "regenerative medicine andheri mumbai"],
      },
      {
        slug: "spine-pain-back-and-neck",
        name: "Spine Pain: Back & Neck",
        shortDescription: "Advanced treatment for chronic back and neck pain using minimally invasive techniques.",
        fullDescription: "Back and neck pain are among the most common and debilitating conditions. Dr. Navita Purohit Vyas offers a comprehensive range of spine pain treatments including epidural steroid injections, facet joint blocks, radiofrequency ablation, and PRP therapy, tailored to each patient's specific diagnosis. [Content to be updated by Dr. Navita]",
        benefits: [
          "Comprehensive diagnosis and treatment",
          "Minimally invasive procedures",
          "Radiofrequency ablation for long-term relief",
          "Avoids unnecessary surgery",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10297_CID_918.png",
        seoTitle: "Back & Neck Pain Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Advanced treatment for chronic back and neck pain at Kokilaben Hospital, Mumbai. Epidural injections, RFA, PRP by Dr. Navita Purohit Vyas.",
        keywords: ["back pain specialist mumbai", "neck pain treatment andheri", "spine pain doctor mumbai", "epidural injection mumbai"],
      },
      {
        slug: "chronic-pelvic-pain",
        name: "Chronic Pelvic Pain",
        shortDescription: "Comprehensive approach to managing persistent pelvic pain conditions.",
        fullDescription: "Chronic pelvic pain is a complex condition that affects quality of life and is often under-diagnosed. Dr. Navita Purohit Vyas provides a multi-disciplinary approach including diagnostic nerve blocks, pelvic floor pain interventions, and neuromodulation techniques for lasting relief. [Content to be updated by Dr. Navita]",
        benefits: [
          "Multi-disciplinary diagnostic approach",
          "Targeted nerve block procedures",
          "Neuromodulation options",
          "Compassionate and thorough evaluation",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10298_CID_918.png",
        seoTitle: "Chronic Pelvic Pain Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Expert treatment for chronic pelvic pain at Kokilaben Hospital, Mumbai. Nerve blocks and neuromodulation by Dr. Navita Purohit Vyas.",
        keywords: ["chronic pelvic pain mumbai", "pelvic pain specialist andheri", "pelvic nerve block mumbai"],
      },
      {
        slug: "joint-and-muscle-injuries",
        name: "Joint & Muscle Injuries",
        shortDescription: "Expert care for sports injuries, arthritis, and musculoskeletal conditions.",
        fullDescription: "Joint and muscle injuries — whether from sports, overuse, or degeneration — require an accurate diagnosis and targeted treatment. Dr. Navita Purohit Vyas uses ultrasound-guided injections, PRP therapy, and prolotherapy for conditions including shoulder, knee, hip, and ankle pain. [Content to be updated by Dr. Navita]",
        benefits: [
          "Ultrasound-guided precision injections",
          "PRP for regenerative healing",
          "Sports injury expertise",
          "Minimally invasive — no surgery",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10299_CID_918.png",
        seoTitle: "Joint & Muscle Pain Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Expert care for joint pain, arthritis, and sports injuries in Mumbai. Ultrasound-guided injections and PRP by Dr. Navita Purohit Vyas.",
        keywords: ["joint pain treatment mumbai", "sports injury specialist andheri", "muscle pain doctor mumbai"],
      },
      {
        slug: "headache-and-migraine",
        name: "Headache & Migraine",
        shortDescription: "Specialized treatment protocols for chronic headaches and migraine management.",
        fullDescription: "Chronic headaches and migraines can be life-limiting. Dr. Navita Purohit Vyas offers specialised interventional treatments for refractory headaches, including occipital nerve blocks, Botulinum toxin for chronic migraine, and trigger point injections. [Content to be updated by Dr. Navita]",
        benefits: [
          "Interventional relief for refractory migraine",
          "Botulinum toxin therapy",
          "Occipital nerve block procedures",
          "Reduced dependency on oral medications",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10300_CID_918.png",
        seoTitle: "Migraine & Headache Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Specialist treatment for chronic migraine and headaches in Mumbai. Botox, nerve blocks, and trigger point injections by Dr. Navita Purohit Vyas.",
        keywords: ["migraine treatment mumbai", "chronic headache specialist andheri", "occipital nerve block mumbai", "botox migraine mumbai"],
      },
      {
        slug: "neuropathic-pain-relief",
        name: "Neuropathic Pain Relief",
        shortDescription: "Advanced interventions for nerve-related pain conditions including diabetic neuropathy.",
        fullDescription: "Neuropathic pain — burning, shooting, or electric shock-like pain caused by nerve damage — requires a specialised approach. Dr. Navita Purohit Vyas treats conditions including diabetic neuropathy, post-herpetic neuralgia, and complex regional pain syndrome (CRPS) using nerve blocks, spinal cord stimulation assessment, and targeted pharmacotherapy. [Content to be updated by Dr. Navita]",
        benefits: [
          "Targeted nerve block therapy",
          "Spinal cord stimulation evaluation",
          "Diabetic neuropathy expertise",
          "Reduces burning and shooting pain",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10301_CID_918.png",
        seoTitle: "Neuropathic Pain Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Expert neuropathic pain relief for diabetic neuropathy, CRPS, and nerve pain in Mumbai. Interventional care by Dr. Navita Purohit Vyas.",
        keywords: ["neuropathic pain treatment mumbai", "diabetic neuropathy specialist mumbai", "nerve pain doctor andheri"],
      },
      {
        slug: "myofascial-pain-therapy",
        name: "Myofascial Pain Therapy",
        shortDescription: "Targeted treatment for trigger points and muscle pain syndromes.",
        fullDescription: "Myofascial pain syndrome involves painful knots (trigger points) in muscles that cause local and referred pain. Dr. Navita Purohit Vyas offers dry needling, trigger point injections, and ultrasound-guided treatments to release trigger points and restore muscle function. [Content to be updated by Dr. Navita]",
        benefits: [
          "Targeted trigger point injections",
          "Dry needling for myofascial release",
          "Ultrasound-guided precision",
          "Quick symptom relief",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10302_CID_918.png",
        seoTitle: "Myofascial Pain & Trigger Point Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Trigger point injections and myofascial pain therapy in Mumbai. Expert treatment by Dr. Navita Purohit Vyas at Kokilaben Hospital.",
        keywords: ["myofascial pain treatment mumbai", "trigger point injection mumbai", "dry needling andheri mumbai"],
      },
      {
        slug: "fibromyalgia-care",
        name: "Fibromyalgia Care",
        shortDescription: "Holistic management of fibromyalgia with multimodal treatment approaches.",
        fullDescription: "Fibromyalgia is a complex chronic pain condition characterised by widespread musculoskeletal pain, fatigue, and sleep disturbances. Dr. Navita Purohit Vyas takes a comprehensive, multimodal approach — combining pharmacological management, trigger point therapy, and lifestyle guidance for sustainable relief. [Content to be updated by Dr. Navita]",
        benefits: [
          "Multimodal, holistic treatment approach",
          "Pharmacological optimisation",
          "Trigger point and pain management",
          "Lifestyle and sleep guidance",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10303_CID_918.png",
        seoTitle: "Fibromyalgia Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Comprehensive fibromyalgia management in Mumbai at Kokilaben Hospital. Multimodal care by Dr. Navita Purohit Vyas, pain specialist.",
        keywords: ["fibromyalgia treatment mumbai", "fibromyalgia specialist andheri", "chronic pain fibromyalgia doctor mumbai"],
      },
      {
        slug: "osteoarthritis-management",
        name: "Osteoarthritis Management",
        shortDescription: "Comprehensive care for degenerative joint conditions to improve mobility.",
        fullDescription: "Osteoarthritis is a leading cause of pain and disability. Dr. Navita Purohit Vyas provides non-surgical management including intra-articular injections (steroid, hyaluronic acid, PRP), ultrasound-guided procedures, and rehabilitation programs to relieve pain and delay surgical intervention. [Content to be updated by Dr. Navita]",
        benefits: [
          "Non-surgical joint pain relief",
          "PRP and hyaluronic acid injections",
          "Ultrasound-guided precision",
          "Improved joint mobility and function",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10304_CID_918.png",
        seoTitle: "Osteoarthritis Treatment in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Non-surgical osteoarthritis management including PRP and hyaluronic acid injections in Mumbai. Expert care by Dr. Navita Purohit Vyas.",
        keywords: ["osteoarthritis treatment mumbai", "knee pain injection mumbai", "joint injection specialist andheri"],
      },
      {
        slug: "palliative-care",
        name: "Palliative Care",
        shortDescription: "Compassionate end-of-life care focusing on comfort and quality of life.",
        fullDescription: "Palliative care focuses on relieving symptoms, pain, and the stress of serious illness — for patients at any stage of a life-limiting condition. Dr. Navita Purohit Vyas provides compassionate, patient-centred palliative care supporting both patients and their families through difficult journeys. [Content to be updated by Dr. Navita]",
        benefits: [
          "Symptom relief and comfort-focused care",
          "Support for patients and families",
          "Coordination with treating specialists",
          "Dignified, compassionate approach",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10867_CID_918.png",
        seoTitle: "Palliative Care in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Compassionate palliative care at Kokilaben Hospital, Mumbai. Dr. Navita Purohit Vyas provides comfort-focused care for serious illness.",
        keywords: ["palliative care mumbai", "palliative medicine specialist andheri", "end of life care mumbai"],
      },
      {
        slug: "neurorehabilitation",
        name: "Neurorehabilitation",
        shortDescription: "Recovery programs for stroke, brain, and spinal cord injuries.",
        fullDescription: "Neurorehabilitation helps patients recover function after neurological injuries including stroke, traumatic brain injury, and spinal cord injury. Dr. Navita Purohit Vyas integrates pain management with rehabilitation medicine to optimise recovery outcomes and support long-term independence. [Content to be updated by Dr. Navita]",
        benefits: [
          "Integrated pain management and rehab",
          "Stroke recovery specialisation",
          "Spinal cord injury programs",
          "Goal-oriented, functional recovery focus",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10307_CID_918.png",
        seoTitle: "Neurorehabilitation in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Expert neurorehabilitation for stroke, brain injury, and spinal cord recovery in Mumbai. Dr. Navita Purohit Vyas at Kokilaben Hospital.",
        keywords: ["neurorehabilitation mumbai", "stroke rehabilitation andheri", "brain injury recovery mumbai"],
      },
      {
        slug: "end-of-life-support",
        name: "End-of-Life Support",
        shortDescription: "Holistic support for patients and families during challenging times.",
        fullDescription: "End-of-life care requires sensitivity, expertise, and compassion. Dr. Navita Purohit Vyas and her team provide holistic support — addressing pain, psychological distress, and practical concerns — to ensure patients spend their final time in comfort and dignity, while supporting family members through the process. [Content to be updated by Dr. Navita]",
        benefits: [
          "Pain and symptom management",
          "Psychological and emotional support",
          "Family guidance and counselling",
          "Dignified, patient-centred care",
        ],
        image: "https://uat-icareheal.s3.ap-south-1.amazonaws.com/uatwebcontent/SERVICEPHOTO_ID_10306_CID_918.png",
        seoTitle: "End-of-Life Care in Mumbai | Dr. Navita Purohit Vyas",
        seoDescription: "Compassionate end-of-life support and holistic care for patients and families in Mumbai. Dr. Navita Purohit Vyas, Kokilaben Hospital.",
        keywords: ["end of life care mumbai", "hospice care andheri", "palliative support mumbai"],
      },
    ];

    // Helper: look up a service by slug
    export function getServiceBySlug(slug: string): Service | undefined {
      return SERVICE_LIST.find((s) => s.slug === slug);
    }
    ```
  </action>
  <verify>
    PowerShell: (Get-Content "src/data/services.ts" | Select-String "slug:").Count
    Expected: 16 (one slug per service)
  </verify>
  <done>src/data/services.ts exports SERVICE_LIST with 16 entries and getServiceBySlug helper. TypeScript compiles without errors (verified by npm run build later).</done>
</task>

</tasks>

<verification>
- [ ] src/data/services.ts exists
- [ ] SERVICE_LIST.length === 16
- [ ] All 16 slugs are unique, lowercase, hyphenated
- [ ] getServiceBySlug is exported
</verification>

<success_criteria>
- [ ] All 16 service objects have all required fields populated
- [ ] File compiles with tsc --noEmit (no TypeScript errors)
</success_criteria>
