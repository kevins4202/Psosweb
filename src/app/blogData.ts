export type Author = {
  slug: string;
  name: string;
  role: string;
  credentials: string[];
  bio: string;
  focus: string;
  photo?: string;
};

export type Article = {
  slug: string;
  title: string;
  deck: string;
  category: string;
  date: string;
  readTime: string;
  authorSlug: string;
  featured?: boolean;
  sections: { heading?: string; paragraphs: string[]; image?: string; caption?: string }[];
  sources?: string[];
};

export const authors: Author[] = [
{
  "slug": "henry-lefever",
  "name": "Henry Lefever",
  "photo": "/authors/henry-lefever.png",
  "role": "Project Save Our Skin Contributor",
  "credentials": [
    "University of Michigan student in Molecular, Cellular, and Developmental Biology",
    "Spanish minor",
    "Gudjonsson lab researcher",
    "Phi Chi Mental Health & Wellness co-chair"
  ],
  "bio": "Henry is a junior studying Molecular, Cellular, and Developmental Biology with a minor in Spanish, and is thrilled to be one of Phi Chi’s Mental Health & Wellness co-chairs! He works in the Gudjonsson lab, using immunohistochemistry staining to identify chronic inflammatory and autoimmune skin diseases in tissue samples in order to improve targeted treatments. Henry also works as a personal care assistant and volunteers at Michigan Medicine Adult Emergency Services, as he’s passionate about pursuing a career in either emergency medicine or dermatology. In his free time, Henry loves to read, listen to records, hike, and work out.",
  "focus": "Skin disease research, dermatology, emergency medicine, and wellness."
},
{
  "slug": "project-save-our-skin",
  "name": "Project Save Our Skin",
  "role": "Community skin-health education",
  "credentials": [],
  "bio": "Stories and interviews from Project Save Our Skin.",
  "focus": "Skin-health education and community outreach."
},
  {
    slug: "sophia-xia",
    name: "Sophia Xia",
    role: "Founder, Project Save Our Skin",
    credentials: [
      "Founder of Project Save Our Skin",
      "Community skin-health educator",
      "Youth nonprofit leader and health-equity advocate",
    ],
    bio: "Sophia founded Project Save Our Skin in 2022 after her own skin-health journey showed her how deeply access, education, and confidence are connected. She leads the organization's national education, donation, and chapter-building work.",
    focus: "Accessible skin-health education, youth advocacy, and community-led prevention.",
  },
  {
    slug: "maya-patel",
    name: "Maya Patel",
    role: "Community Education Contributor",
    credentials: [
      "Medical student",
      "Community dermatological health educator",
      "Sun-safety outreach volunteer",
    ],
    bio: "Maya translates evidence-informed prevention guidance into approachable, practical resources for families and community groups. Her outreach work centers on making everyday sun protection easier to understand and use.",
    focus: "Sun protection, prevention education, and health communication.",
  },
  {
    slug: "aisha-rahman",
    name: "Aisha Rahman",
    role: "Student Wellness Contributor",
    credentials: [
      "Collegiate health advocate",
      "Peer wellness educator",
      "Project Save Our Skin chapter volunteer",
    ],
    bio: "Aisha writes about the intersection of skin health, confidence, and student wellness. She believes good health education should feel welcoming, stigma-free, and relevant to everyday life.",
    focus: "Student wellness, acne confidence, and compassionate health education.",
  },
];

export const articles: Article[] = [
{
  "slug": "red-light-therapy-beneficial-or-bogus",
  "title": "Red Light Therapy: Beneficial or Bogus?",
  "deck": "An exploration of photobiomodulation, the evidence behind red light therapy, and what to consider about at-home devices.",
  "category": "Skin science",
  "date": "",
  "readTime": "4 min read",
  "authorSlug": "henry-lefever",
  "sections": [
    {
      "paragraphs": [
        "By now, if you’re on social media and your algorithm has picked up on even a remote interest in skincare, you’ve likely seen advertisements for non-invasive red light therapy masks and wands (to name just a couple of the products that are promoted), with the promise of addressing wrinkles and fine lines, acne, and scarring, improving skin texture, and even accelerating wound healing. But does it actually work? If so, how does it work mechanistically? And is investing hundreds of dollars, not to mention the time commitment, into a product like an LED red light face mask that makes you look like Jason Voorhees actually worth it?"
      ]
    },
    {
      "paragraphs": [
        "The body of research points to: yes…? To begin, it’s critical that we first understand the biological mechanism that drives so much of the marketing—and also dermatological research—that has been going on for the past several years, known as photobiomodulation: photons, or light particles, target the mitochondria of skin cells. In the case of red light therapy, these photons come from red (often 630-660 nanometers [nm]) and, in some devices, near-infrared light (often 830-850 nm).[1] The mitochondria, or as it is commonly known, the “powerhouse of the cell,” produces adenosine triphosphate, or ATP, which is the chemical energy that cells employ not only to function, but also to heal and proliferate. Within the mitochondria is the enzyme CcO, or Cytochrome c oxidase (complex IV), which reduces oxygen to water and pumps protons across the inner mitochondrial membrane, so that ATP synthase (complex V) can use that gradient to effectively synthesize ATP.[2]"
      ]
    },
    {
      "paragraphs": [
        "Under certain conditions, not limited to when cells age or experience stress, nitric oxide (NO) can bind to CcO and interfere with mitochondrial respiration.[3] According to one leading hypothesis, when red light is absorbed by CcO, this absorption of these photons by CcO induces photodissociation, which essentially means that the nitric oxide is kicked off of CcO and allows it to resume its reduction of oxygen for the downstream formation of ATP. This change in mitochondrial activity results in downstream transcription of genes that code for the stimulation of fibroblasts, the cells that produce collagen.[4][5] Collagen is the most abundant protein in the human body, and serves as the building block of skin and connective tissue. Furthermore, the proposed release of NO, a vasodilator, from CcO, may relax local vascular smooth muscle tissue and can temporarily improve blood flow to the treated area, although more research is necessary for this specific pathway.[6]"
      ]
    },
    {
      "paragraphs": [],
      "image": "/blog-images/red-light-therapy-beneficial-or-bogus.png",
      "caption": "Figure 1. Proposed cellular mechanisms of photobiomodulation, where red and near-infrared light interact with Cytochrome c Oxidase (labelled COX here) to influence ATP production and other byproducts like reactive oxygen species (ROS) and ionic calcium, which are implicated in cell metabolism and proliferation.[7]"
    },
    {
      "paragraphs": [
        "Promising results from a 2014 clinical trial involving 128 consistent volunteers were found with regard to this mechanism: participants received either red light technology (RLT; between 611 and 650 nm) therapy or a broader-spectrum treatment, energizing light technology (ELT; between 570 and 850 nm) therapy twice weekly, and results were compared with an untreated control group. The RLT and ELT treatment groups, after 30 treatment sessions, demonstrated statistically significant improvements in self-reported skin complexion (p < 0.001 for RLT and ELT), intradermal collagen density (p < 0.001 for RLT and ELT), and physician-assessed wrinkle appearance (p < 0.001 for RLT, ELT, and control).[8] Nevertheless, this study enlisted highly-sophisticated clinical treatment equipment, and not at-home RLT therapy tools; so while red light therapy is supported by clinical research for cosmetic improvements, this does not mean that the commercially-available devices advertised on social media will yield similar results."
      ]
    },
    {
      "paragraphs": [
        "The reality is, however, that these treatments are far from cheap. A quick Google search will show at-home red light therapy mask treatments between $100 to $500, which for anyone is a lot of money to be spending on skincare (and a lot of money, period), when you could alternatively work on preventing the signs of aging ahead of time by wearing sunscreen. Studies focused on improving skin texture and elasticity have employed red light wavelengths between 630 and 660 nm, but treatment efficacy also depends on light intensity and the duration of exposure.[9]"
      ]
    },
    {
      "paragraphs": [
        "Additionally, some of these products sold don’t disclose the light wavelength or intensity. Without this disclosure, you could end up spending hundreds of dollars on a mask or wand with uncertain efficacy and whose treatment parameters do not correspond to those addressed in clinical research. And, if you are looking to get treatment at a dermatology clinic, be aware that cosmetic treatment will not be covered by insurance and you will have to pay out-of-pocket."
      ]
    },
    {
      "paragraphs": [
        "The growing public interest achieved through strategic marketing tactics on social media by companies trying to sell their products speaks to a broader issue in our culture regarding aging. It is normal to have fine lines, wrinkles, and uneven skin texture—I myself do not have perfect skin, and can get in my head about fine lines on my forehead, around my eyes, and near my chin. If you have the money and time to spend for a mask or clinical treatment, go for it! If not, like most people, consistent sunscreen use can prevent UV-related aging and damage at the outset."
      ]
    }
  ],
  "featured": true,
  "sources": [
    "Spongberg, C. V., Stack, E. R., Aprigliano, C., Grinis, D., Sawicki, S., & Elway, M. (2026). What to Look for in Red Light Therapy: A Product Guide Backed by Science. Cureus, 18(3), e105378. https://doi.org/10.7759/cureus.105378",
    "Rousseau, D. L., Ishigami, I., & Yeh, S. R. (2025). Structural and functional mechanisms of cytochrome c oxidase. Journal of inorganic biochemistry, 262, 112730. https://doi.org/10.1016/j.jinorgbio.2024.112730",
    "Mezzacappo, N. F., Inada, N. M., Siqueira-Santos, E. S., Vollet-Filho, J. D., Castilho, R. F., Denton, M. L., & Bagnato, V. S. (2025). Exploring Immediate Photon Effects From 635 nm Light on Mitochondrial Bioenergetics. Journal of biophotonics, 18(10), e202500162. https://doi.org/10.1002/jbio.202500162",
    "de Freitas, L. F., & Hamblin, M. R. (2016). Proposed Mechanisms of Photobiomodulation or Low-Level Light Therapy. IEEE journal of selected topics in quantum electronics : a publication of the IEEE Lasers and Electro-optics Society, 22(3), 7000417. https://doi.org/10.1109/JSTQE.2016.2561201",
    "Maghfour, J., Ozog, D. M., Mineroff, J., Jagdeo, J., Kohli, I., & Lim, H. W. (2024). Photobiomodulation CME part I: Overview and mechanism of action. Journal of the American Academy of Dermatology. https://doi.org/10.1016/j.jaad.2023.10.073",
    "de Freitas, L. F., & Hamblin, M. R. (2016). Proposed Mechanisms of Photobiomodulation or Low-Level Light Therapy.",
    "Maghfour, J., Ozog, D. M., Mineroff, J., Jagdeo, J., Kohli, I., & Lim, H. W. (2024). Photobiomodulation CME part I: Overview and mechanism of action.",
    "Wunsch, A., & Matuschka, K. (2014). A controlled trial to determine the efficacy of red and near-infrared light treatment in patient satisfaction, reduction of fine lines, wrinkles, skin roughness, and intradermal collagen density increase. Photomedicine and laser surgery, 32(2), 93–100. https://doi.org/10.1089/pho.2013.3616",
    "de Freitas, L. F., & Hamblin, M. R. (2016). Proposed Mechanisms of Photobiomodulation or Low-Level Light Therapy."
  ]
},
{
  "slug": "minoxidil-how-does-it-work",
  "title": "Minoxidil: How Does it Work? Should I Opt for Oral or Topical Treatment?",
  "deck": "Henry Lefever explores the proposed mechanisms of minoxidil and the considerations surrounding topical and oral treatment.",
  "category": "Hair health",
  "date": "",
  "readTime": "5 min read",
  "authorSlug": "henry-lefever",
  "sections": [
    {
      "paragraphs": [
        "Minoxidil, in both oral and topical forms, has exploded in recent years due to increased public interest in treating, most commonly, androgenetic alopecia (AGA), which accounts for 95% of all hair loss.[1] AGA is characterized by terminal hairs (the thicker, more pigmented hairs found on the scalp, among other places on the body) becoming miniaturized. In AGA, testosterone is converted by the enzyme 5-alpha reductase into dihydrotestosterone (DHT), which binds to hair follicles and causes this miniaturization. In males, this presents as frontal hairline recession and vertex thinning, or hair becoming thinner at the crown (male pattern baldness); for females, hair density over the crown decreases, although frontal hairline does not normally recede (female pattern hair loss).[2] For the sake of this blog post, I’m going to focus primarily on AGA (a genetic and hormonal condition, as opposed to an autoimmune condition, like alopecia areata, or AA) due to the aforementioned scope of minoxidil in its treatment. Before beginning, however, it’s crucial to note that research into the precise molecular mechanisms of minoxidil is still ongoing, and that proposed pathways remain subject to further investigation.[3] Still, how does minoxidil work?"
      ]
    },
    {
      "paragraphs": [
        "Minoxidil itself is a prodrug (a drug that becomes activated once inside the body) that is converted into its active phase, minoxidil sulfate, by the enzyme sulfotransferase, which is located in hair follicles and vascular smooth muscle (cells in the middle, or tunica media, layer of blood vessel walls that regulate blood pressure, among other key functions). It’s important to acknowledge that individual sulfotransferase activity can determine how effective of a response one has to minoxidil. Minoxidil sulfate, as a metabolite, opens ATP-sensitive potassium (K+) channels in vascular smooth muscle cells near the hair follicle, hyperpolarizing the cell membrane through the movement of K+ out of the smooth muscle cell, resulting in a more negative overall charge. This subsequently closes voltage-activated calcium (Ca2+) channels and by extension decreases the entry of Ca2+ into the vascular smooth muscle cell membrane. Ca2+ increase is associated with vasoconstriction, or the narrowing of blood vessels by contracting smooth muscle cells in the vessel wall. By decreasing vasoconstricting intracellular Ca2+, nutrient and oxygen-rich blood flow is increased to the hair follicles, which can stimulate hair growth.[4]"
      ]
    },
    {
      "paragraphs": [
        "Research, furthermore, suggests that minoxidil treatment prolongs the anagen (growth) phase of the hair cycle by activating the β-catenin pathway. β-catenin is a protein found in (but not exclusively in) dermal papilla cells (densely-clustered cells at the base of the hair follicles that, once the hair follicle is mature, control the hair cycle from the anagen, or growth, phase; to the catagen, or regression, phase; and to the telogen, or resting, phase). Minoxidil, most likely through localized intracellular conversion to minoxidil sulfate within the follicular tissue, increases phosphorylation of Protein Kinases A (PKA) and B (PKB), which subsequently inactivate the Glycogen Synthase Kinase 3β (GSK3β) enzyme that ordinarily marks β-catenin for destruction. In doing so, β-catenin accumulates in the cytoplasm of dermal papilla cells, translocates to the cell nucleus, and binds to target gene transcription factors that prolong the anagen phase, such as EP2 receptors.[5] The prolongation of the anagen phase by minoxidil isn’t just limited to the β-catenin pathway: minoxidil activates the prostaglandin endoperoxide synthase-1 (PGHS-1) enzyme, producing prostaglandin H2, which then spontaneously decomposes into prostaglandin E2 (PGE2) in vitro. PGE2 binds to these EP2 receptors expressed from the β-catenin pathway, sending a signal to surrounding matrix cells to proliferate, thus enlarging the follicle root’s size.[6]"
      ]
    },
    {
      "paragraphs": [
        "Another mechanism through which minoxidil may increase hair growth, derived from research in vitro, is that minoxidil, in its prodrug form, can promote the release of vascular endothelial growth factors (VEGFs; signaling proteins that stimulate new blood vessel growth, also known as angiogenesis) in dermal papilla cells. It is in these dermal papilla cells that, during the anagen phase, VEGF expression is at its highest, and which decreases during the catagen and telogen phases.[7] Additionally, one study found that topical application of higher doses of minoxidil can directly inhibit hypoxia-inducible factor (HIF) prolyl hydroxylase-2 (PHD-2), which destroys HIF-1ɑ (hypoxia-inducible factor 1-alpha, a protein and transcription factor that is active in the low-oxygen—hypoxic—environment of the scalp), the transcription factor which promotes the transcription and secretion of VEGFs. These VEGFs, in turn, maintain proper vasculature around the hair follicle during the anagen, or growth, phase.[8]"
      ]
    },
    {
      "paragraphs": [],
      "image": "/blog-images/minoxidil-how-does-it-work.png",
      "caption": "Figure 1. The mechanism of action for topical minoxidil, which promotes the release of vascular endothelial growth factor (VEGF) signaling proteins that maintain follicle vasculature during the growth phase, growth (anagen) phase-prolonging signaling molecule prostaglandin E2 (PGE2), and the HIF-1ɑ transcription factor that promotes VEGF secretion.[9]"
    },
    {
      "paragraphs": [
        "This is, in essence, my long-winded and research-based way of saying that minoxidil works, and that the literature points to topical minoxidil application as a means of treating hair thinning and loss, provided the more concentrated, local layer of the drug can inhibit HIF PHD-2.1,6 However, while an enormous body of research into minoxidil spanning decades supports its use for treating AGA, undesirable side effects have been reported, such as irritant or allergic contact dermatitis on the scalp with the use of topical minoxidil, unwanted hair growth (that subsides after terminating minoxidil use, and is most common with higher concentrations of topical solution, as well as oral medication), and adverse cardiovascular symptoms from oral minoxidil use. Furthermore, and importantly, minoxidil is extremely toxic to cats and dogs, especially the former, for whom exposure can be fatal and can cause toxicity by licking treated scalps, fingers with solution on them, or contact with discarded applicators.[10] Topical and oral minoxidil treatments should be made inaccessible to pets by disposal in outside garbage bins once empty, and in closed cabinets and drawers away from the ground. Proper hand washing after topical application is imperative, as well."
      ]
    }
  ],
  "sources": [
    "Shen, Y., Zhu, Y., Zhang, L., Sun, J., Xie, B., Zhang, H., & Song, X. (2023). New Target for Minoxidil in the Treatment of Androgenetic Alopecia. Drug design, development and therapy, 17, 2537–2547. https://doi.org/10.2147/DDDT.S427612",
    "Suchonwanit, P., Thammarucha, S., & Leerunyakul, K. (2019). Minoxidil and its use in hair disorders: a review. Drug design, development and therapy, 13, 2777–2786. https://doi.org/10.2147/DDDT.S214907",
    "Patel, P., Nessel, T. A., & Kumar D, D. (2023). Minoxidil. In StatPearls. StatPearls Publishing.",
    "Suchonwanit, P., Thammarucha, S., & Leerunyakul, K. (2019). Minoxidil and its use in hair disorders: a review.",
    "Kwack, M. H., Kang, B. M., Kim, M. K., Kim, J. C., & Sung, Y. K. (2011). Minoxidil activates β-catenin pathway in human dermal papilla cells: A possible explanation for its anagen prolongation effect. Journal of Dermatological Science, 62(3), 154–159. https://doi.org/10.1016/j.jdermsci.2011.01.013",
    "Michelet, J. F., Commo, S., Billoni, N., Mahé, Y. F., & Bernard, B. A. (1997). Activation of cytoprotective prostaglandin synthase-1 by minoxidil as a possible explanation for its hair growth-stimulating effect. The Journal of investigative dermatology, 108(2), 205–209. https://doi.org/10.1111/1523-1747.ep12334249",
    "Lachgar, S., Charveron, M., Gall, Y., & Bonafe, J. L. (1998). Minoxidil upregulates the expression of vascular endothelial growth factor in human hair dermal papilla cells. The British journal of dermatology, 138(3), 407–411. https://doi.org/10.1046/j.1365-2133.1998.02115.x",
    "Yum, S., Jeong, S., Kim, D., Lee, S., Kim, W., Yoo, J. W., Kim, J. A., Kwon, O. S., Kim, D. D., Min, D. S., & Jung, Y. (2017). Minoxidil Induction of VEGF Is Mediated by Inhibition of HIF-Prolyl Hydroxylase. International journal of molecular sciences, 19(1), 53. https://doi.org/10.3390/ijms19010053",
    "Parikh, A. K., Tan, I. J., Wolfe, S. M., & Cohen, B. A. (2024). Advances in Topical Therapies for Clinically Relevant and Prevalent Forms of Alopecia. Life, 14(12), 1577. https://doi.org/10.3390/life14121577",
    "Ong, M. M., Parsons, B., & Lipner, S. R. (2025). Risks of minoxidil toxicity for household pets. Toxicology Communications, 9(1). https://doi.org/10.1080/24734306.2025.2583667"
  ]
},
{
  "slug": "tretinoin-what-is-it-and-how-does-it-work",
  "title": "Tretinoin: What is it, and how does it work?",
  "deck": "A closer look at the cellular pathways behind topical tretinoin, its effects on skin, and its side effects.",
  "category": "Skin science",
  "date": "",
  "readTime": "4 min read",
  "authorSlug": "henry-lefever",
  "sections": [
    {
      "paragraphs": [
        "Tretinoin is a derivative of vitamin A, also known as all-trans retinoic acid (which for the sake of brevity, I’m going to refer to as ATRA; I’m also going to be focusing on topical tretinoin instead of oral tretinoin due to the former’s relevance in treating acne).[1] ATRA is a retinoid, meaning that it’s a molecule that activates retinoic acid receptors that modulate cell proliferation; it’s also a fat-soluble molecule, meaning that it’s able to cross the phospholipid membrane of keratinocytes once absorbed into the skin.[2],[3]"
      ]
    },
    {
      "paragraphs": [
        "Once inside the cell, ATRA binds to non-liganded (apo-) cellular retinoic acid-binding protein II (CRABP-II) on the cytoplasmic face of the endoplasmic reticulum. This bound CRABP-II undergoes a structural shift in the amino acids that make up its nuclear localization signal (NLS), which is recognized by a nuclear import protein, importin α. In addition to this change in the NLS, ATRA-bound CRABP-II is also SUMOylated—meaning that a Small Ubiquitin-like Modifier (SUMO) protein binds to CRABP-II at a specific lysine amino acid residue (K102). This enables the complex to dissociate from the endoplasmic reticulum so that importin α can bring it to the cell nucleus.[4] Think of CRABP-II here as a package, the NLS as a delivery address sticker, the endoplasmic reticulum as the post office, and importin α as the delivery truck that brings CRABP-II to your house (the nucleus). Here, in the nucleus, the bound (holo form) of CRABP-II docks onto retinoic acid receptors (RARs), forming a complex that essentially “channels” ATRA to RAR.[5] In epidermal cells, the most highly-expressed RAR subtype is RAR-gamma, or RAR-ɣ; RAR-ɣ forms a heterodimer with retinoid X receptor subtype alpha (RXR-α), which binds to retinoic acid response elements, or RAREs, to mediate gene expression.[6],[7],[8] While this signaling increases cell turnover in epidermal keratinocytes, ATRA also interacts with dermal fibroblasts in the dermis (below the epidermis), activating RAR/RXR signaling there and driving the upregulation of genes like COL1A1.[9],[10] COL1A1 encodes the instructions for making the building blocks of type 1 collagen, which comprises 90% of all collagen in the body and provides necessary structural support to the skin.10 It’s because of these epidermal and dermal effects that tretinoin is used to treat both acne and fine lines and wrinkles.2,3"
      ]
    },
    {
      "paragraphs": [],
      "image": "/blog-images/tretinoin-what-is-it-and-how-does-it-work.png",
      "caption": "Figure 1. Proposed intracellular mechanism of ATRA-bound CRABP-II SUMOylation at lysine residue 102 (K102) and nuclear translocation via importin α. Inside the nucleus, CRABP-II forms a transient channel with the RAR subunit of the RAR-RXR heterodimer, channeling ATRA to RAR before exiting the nucleus.4 While the recycling of importin α back to the cytoplasm via nuclear RanGTP and CSE1L/CAS export is omitted from this diagram, this pathway is well characterized.[11] Nevertheless, the precise mechanism of apo-CRABP-II’s exit from the nucleus remains unknown."
    },
    {
      "paragraphs": [
        "Tretinoin, however, is not limited to increased collagen production, and can reduce inflammatory responses by way of holo-RAR/RXR heterodimers inhibiting the Nuclear Factor-κB (NF-κB) transcription factor that upregulates proinflammatory cytokine (small signaling proteins that help fight infections) formation. Specifically, these heterodimers downregulate genes encoding Toll-like receptor 2 (TLR2), a cellular sensor for C. acnes on immune cells like monocytes.[12] TLR2, upon interacting with C. acnes, begins a cascade where intracellular proteins eventually phosphorylate (activate) IκB Kinase (IKK), the latter of which phosphorylates (deactivates) inhibitory IκB protein attached to NF-κB in the cytoplasm. This allows NF-κB to translocate to the cell nucleus and begin transcribing proinflammatory cytokine genes.[13],[14] So, when holo-RAR/RXR heterodimers downregulate TLR2 transcription, NF-κB is left in the cytoplasm, and the proinflammatory response that characterizes acne vulgaris is inhibited.11"
      ]
    },
    {
      "paragraphs": [
        "Holo-RAR/RXR heterodimers, moreover, transrepress both NF-κB and Activator Protein 1 (AP-1) transcription factors by stealing coactivators away from AP-1 and NF-κB through an ATRA-induced conformational change, in addition to physically binding to and inhibiting AP-1 and NF-κB.[15],[16] All of this is to say, ATRA binding in the nucleus of keratinocytes downregulates proinflammatory AP-1 and NF-κB transcriptional activity. Importantly, both AP-1 and NF-κB DNA-binding activity is higher in inflammatory acne lesions, leading to a higher expression of matrix metalloproteinases 1, 3, and 9 (MMP-1, MMP-3, and MMP-9), which are transported from the epidermis to the dermis and degrade collagen, and cause atrophic (“pitted”) acne scarring.[17]"
      ]
    },
    {
      "paragraphs": [
        "So while tretinoin isn’t magic, its mechanism of action is something extraordinary: fat-soluble ATRA produces an entire signaling cascade when it enters keratinocytes through the fatty phospholipid bilayer! CRABP-II binds with ATRA, and is transported into the nucleus by importin α once SUMOylated in the endoplasmic reticulum. From there, CRABP-II channels ATRA to RAR-ɣ/RXR-α to regulate gene transcription and increase cell turnover in epidermal keratinocytes, all while stimulating dermal fibroblasts deeper beneath the skin’s surface to increase COL1A1 gene expression and type 1 collagen production. RAR-ɣ/RXR-α also inhibits transcription factors AP-1 and NF-κB, which play significant roles in the transcription of genes involved in proinflammatory responses and collagen degradation through MMP activity."
      ]
    },
    {
      "paragraphs": [
        "Still, topical tretinoin is not without its side effects, common ones being pruritus (itching), erythema (changes in skin color due to increased blood flow in the capillaries closest to the surface of the skin), and dryness/flakiness.3,[18] Still, these symptoms peak during the first weeks of use, as keratinocyte turnover is amplified and skin is shed at a higher rate than normal, contributing to a thinner stratum corneum (the outermost layer of the skin) and increasing sun sensitivity.2,9 Moreover, ATRA is degraded by sunlight, and should be applied only at night followed by sunscreen during the day.3"
      ]
    },
    {
      "paragraphs": [
        "I would advise anyone considering topical tretinoin to talk to a dermatologist about what works for your skin—for me personally, it’s a nighttime prescription topical benzoyl peroxide treatment. Still, not using tretinoin myself doesn’t make its mechanism any less spectacular."
      ]
    }
  ],
  "sources": [
    "Saleh, H. M., Masood, S., & Schlessinger, J. (2026). Acne Vulgaris. In StatPearls. StatPearls Publishing.",
    "Szymański, Ł., Skopek, R., Palusińska, M., Schenk, T., Stengel, S., Lewicki, S., Kraj, L., Kamiński, P., & Zelent, A. (2020). Retinoic Acid and Its Derivatives in Skin. Cells, 9(12), 2660. https://doi.org/10.3390/cells9122660",
    "Motamedi, M., Chehade, A., Sanghera, R., & Grewal, P. (2022). A Clinician's Guide to Topical Retinoids. Journal of cutaneous medicine and surgery, 26(1), 71–78. https://doi.org/10.1177/12034754211035091",
    "Majumdar, A., Petrescu, A. D., Xiong, Y., & Noy, N. (2011). Nuclear translocation of cellular retinoic acid-binding protein II is regulated by retinoic acid-controlled SUMOylation. The Journal of biological chemistry, 286(49), 42749–42757. https://doi.org/10.1074/jbc.M111.293464",
    "Budhu, A. S., & Noy, N. (2002). Direct channeling of retinoic acid between cellular retinoic acid-binding protein II and retinoic acid receptor sensitizes mammary carcinoma cells to retinoic acid-induced growth arrest. Molecular and cellular biology, 22(8), 2632–2641. https://doi.org/10.1128/MCB.22.8.2632-2641.2002",
    "Elder, J. T., Fisher, G. J., Zhang, Q. Y., Eisen, D., Krust, A., Kastner, P., Chambon, P., & Voorhees, J. J. (1991). Retinoic acid receptor gene expression in human skin. The Journal of investigative dermatology, 96(4), 425–433. https://doi.org/10.1111/1523-1747.ep12469889",
    "Elder, J. T., Aström, A., Pettersson, U., Tavakkol, A., Krust, A., Kastner, P., Chambon, P., & Voorhees, J. J. (1992). Retinoic acid receptors and binding proteins in human skin. The Journal of investigative dermatology, 98(6 Suppl), 36S–41S. https://doi.org/10.1111/1523-1747.ep12462180",
    "Xiao, J. H., Durand, B., Chambon, P., & Voorhees, J. J. (1995). Endogenous retinoic acid receptor (RAR)-retinoid X receptor (RXR) heterodimers are the major functional forms regulating retinoid-responsive elements in adult human keratinocytes. Binding of ligands to RAR only is sufficient for RAR-RXR heterodimers to confer ligand-dependent activation of hRAR beta 2/RARE (DR5). The Journal of biological chemistry, 270(7), 3001–3011. https://doi.org/10.1074/jbc.270.7.3001",
    "Kong, R., Cui, Y., Fisher, G. J., Wang, X., Chen, Y., Schneider, L. M., & Majmudar, G. (2016). A comparative study of the effects of retinol and retinoic acid on histological, molecular, and clinical properties of human skin. Journal of cosmetic dermatology, 15(1), 49–57. https://doi.org/10.1111/jocd.12193",
    "Quan, T. (2023). Human Skin Aging and the Anti-Aging Properties of Retinol. Biomolecules, 13(11), 1614. https://doi.org/10.3390/biom13111614",
    "Lange, A., Mills, R. E., Lange, C. J., Stewart, M., Devine, S. E., & Corbett, A. H. (2007). Classical nuclear localization signals: definition, function, and interaction with importin alpha. The Journal of biological chemistry, 282(8), 5101–5105. https://doi.org/10.1074/jbc.R600026200",
    "Liu, P. T., Krutzik, S. R., Kim, J., & Modlin, R. L. (2005). Cutting edge: all-trans retinoic acid down-regulates TLR2 expression and function. Journal of immunology (Baltimore, Md. : 1950), 174(5), 2467–2470. https://doi.org/10.4049/jimmunol.174.5.2467",
    "Lew, B. L., Sim, W. Y., & Kim, N. I. (2009). Expression of Toll-like Receptor 2 in Cultured Human Keratinocytes: The Effect of Bacterial Antigens, Cytokines and Calcium Concentration. Annals of dermatology, 21(4), 337–344. https://doi.org/10.5021/ad.2009.21.4.337",
    "Kim, E. O., Park, D., Ha, I. J., Bae, S. E., Lee, M. Y., Yun, M., & Kim, K. (2024). The Secretion of Inflammatory Cytokines Triggered by TLR2 Through Calcium-Dependent and Calcium-Independent Pathways in Keratinocytes. Mediators of inflammation, 2024, 8892514. https://doi.org/10.1155/mi/8892514",
    "Nagpal, S., Athanikar, J., & Chandraratna, R. A. (1995). Separation of transactivation and AP1 antagonism functions of retinoic acid receptor alpha. The Journal of biological chemistry, 270(2), 923–927. https://doi.org/10.1074/jbc.270.2.923",
    "Benkoussa, M., Brand, C., Delmotte, M. H., Formstecher, P., & Lefebvre, P. (2002). Retinoic acid receptors inhibit AP1 activation by regulating extracellular signal-regulated kinase and CBP recruitment to an AP1-responsive promoter. Molecular and cellular biology, 22(13), 4522–4534. https://doi.org/10.1128/MCB.22.13.4522-4534.2002",
    "Kang, S., Cho, S., Chung, J. H., Hammerberg, C., Fisher, G. J., & Voorhees, J. J. (2005). Inflammation and extracellular matrix degradation mediated by activated transcription factors nuclear factor-kappaB and activator protein-1 in inflammatory acne lesions in vivo. The American journal of pathology, 166(6), 1691–1699. https://doi.org/10.1016/s0002-9440(10)62479-0",
    "Chen, S., Ostrowski, J., Whiting, G., Roalsvig, T., Hammer, L., Currier, S. J., Honeyman, J., Kwasniewski, B., Yu, K. L., & Sterzycki, R. (1995). Retinoic acid receptor gamma mediates topical retinoid efficacy and irritation in animal models. The Journal of investigative dermatology, 104(5), 779–783. https://doi.org/10.1111/1523-1747.ep12606988"
  ]
},
{
  "slug": "glow-without-the-risk",
  "title": "Glow Without the Risk: Why Airbrush Tans Are the Better Choice Over UV Tanning Beds",
  "deck": "A conversation with Chicago airbrush artist Denna about airbrush tanning and UV tanning beds.",
  "category": "Sun safety",
  "date": "",
  "readTime": "2 min read",
  "authorSlug": "project-save-our-skin",
  "sections": [
    {
      "paragraphs": [
        "Social media has made the pursuit of the perfect golden glowy look more popular than ever. Everyone seems to want that sun-kissed look year-round—and honestly, we get it. But while a glowing tan might be a winter pick-me-up, there's a right and wrong way to achieve it."
      ]
    },
    {
      "paragraphs": [
        "To dive deeper into the world of tanning, we sat down with expert airbrush artist Denna, the founder of The Airbrush Girl, a custom airbrush tanning service based in Chicago’s North Suburbs. Denna has been in the tanning industry since she was just 13, running an indoor tanning salon with her mom. Even then, she knew that UV tanning beds weren’t great for health. But everything changed when her supplier introduced her to Dihydroxyacetone (DHA), a chemical that reacts with the outer layer of dead skin to give it that tanned appearance without the harmful UV exposure."
      ]
    },
    {
      "paragraphs": [
        "Around that same time, Australia banned UV tanning beds—a move that caught Denna’s attention. Inspired, she made the switch to airbrush tanning, where she now uses formulas with 14-16% DHA. Unlike UV tanning, which takes time for the color to develop, airbrush tans give you a gorgeous, sun-kissed glow in just 24-48 hours. With proper care, the tan fades evenly, looks better, and—best of all—is much healthier. Plus, Denna’s solution is packed with Vitamin D3 for extra hydration and moisture, something UV tanning beds just can’t offer."
      ]
    },
    {
      "paragraphs": [
        "Denna’s clients include many who have battled skin cancer. For them—and anyone concerned about their skin—airbrush tanning is a lifesaver. It doesn’t speed up the aging process like UV tanning, which can lead to premature wrinkles and sun spots."
      ]
    },
    {
      "paragraphs": [
        "Now, let’s talk about the ugly truth behind indoor UV tanning beds. They’re addictive. People love them for the quick tan and the boost of Vitamin D, but every time you step into a tanning bed, your risk of developing skin cancer skyrockets by 20%. For those under 30, the risk is even higher. And if you care about your skin’s appearance UV exposure ages you fast, causing wrinkles and sun spots before their time."
      ]
    },
    {
      "paragraphs": [
        "So, if your goal is smooth, glowing skin, indoor tanning beds are not your friend."
      ]
    },
    {
      "paragraphs": [
        "If you’re looking for a healthy dose of Vitamin D or struggling with seasonal depression, there are far better ways to get your fix than baking under harmful UV rays. Red light therapy, infrared saunas, or even yoga are fantastic alternatives that not only boost your mood but also improve your overall health."
      ]
    },
    {
      "paragraphs": [
        "Denna’s clients are all about living a healthy, balanced lifestyle. They take care of their skin, they work out, and they treat themselves to spa days. Skipping UV tanning beds isn’t just about preventing skin cancer—it’s part of a broader approach to staying healthy and making smart choices for your body and skin."
      ]
    },
    {
      "paragraphs": [
        "If you’re interested in booking an airbrush spray tan session with Denna, you can find her on Instagram at @theairbrushgirl, or head over to her website to book your session."
      ]
    }
  ]
},
  {
    slug: "sun-protection-is-community-care",
    title: "Sun Protection Is Community Care",
    deck: "Small, shared habits can make prevention more accessible—from the family picnic to the neighborhood summer camp.",
    category: "Prevention",
    date: "May 18, 2025",
    readTime: "5 min read",
    authorSlug: "sophia-xia",
    sections: [
      {
        paragraphs: [
          "Sun safety is often framed as a personal routine, but prevention becomes far more powerful when communities practice it together. A reminder from a friend, a shade tent at an outdoor event, or sunscreen available at camp can turn knowledge into a habit.",
          "That is why Project Save Our Skin brings education into familiar public spaces. Clear information is important, but access to the tools that support healthy choices matters just as much.",
        ],
      },
      {
        heading: "Make protection visible",
        paragraphs: [
          "Normalize seeking shade, wearing protective clothing, and reapplying broad-spectrum sunscreen. When adults and peers model these choices without embarrassment, younger community members learn that prevention is ordinary—not excessive.",
          "Skin health belongs in everyday wellness conversations. The goal is not fear; it is confidence built through practical knowledge.",
        ],
      },
      {
        heading: "Start with one shared habit",
        paragraphs: [
          "Choose one action your group can repeat: keep sunscreen near the door, add shade breaks to outdoor programming, or include a sun-safety reminder in event materials. Consistency makes care easier to remember and easier to share.",
        ],
      },
    ],
  },
  {
    slug: "a-simple-guide-to-everyday-sun-safety",
    title: "A Simple Guide to Everyday Sun Safety",
    deck: "An approachable checklist for building a routine that works on busy school, work, and family days.",
    category: "Skin 101",
    date: "April 7, 2025",
    readTime: "4 min read",
    authorSlug: "maya-patel",
    sections: [
      {
        paragraphs: [
          "A useful sun-safety routine does not need to be complicated. Start with a broad-spectrum sunscreen, protective clothing when possible, and shade during long stretches outdoors.",
          "Apply sunscreen to commonly missed areas such as ears, the back of the neck, and the tops of the feet. Follow the product label and remember to reapply, especially after swimming or sweating.",
        ],
      },
      {
        heading: "Build a routine you can repeat",
        paragraphs: [
          "Pair sunscreen with a habit you already have, such as brushing your teeth or packing your bag. Keep a backup where you are likely to need it. The best routine is the one that fits your day consistently.",
        ],
      },
    ],
  },
  {
    slug: "acne-confidence-and-kindness",
    title: "Acne, Confidence, and a Little More Kindness",
    deck: "Skin changes can affect more than appearance. Compassionate language helps create room for confidence and care.",
    category: "Confidence",
    date: "March 12, 2025",
    readTime: "6 min read",
    authorSlug: "aisha-rahman",
    sections: [
      {
        paragraphs: [
          "Acne is common, but the emotions surrounding it can feel isolating. Casual comments and unrealistic images can turn a skin concern into a source of shame. A kinder culture starts by treating skin changes as a health experience—not a character flaw.",
          "Support can be simple: listen without offering unsolicited fixes, avoid commenting on another person's appearance, and encourage professional guidance when someone wants it.",
        ],
      },
      {
        heading: "Confidence is not conditional",
        paragraphs: [
          "People deserve to participate fully in school, work, photos, and relationships on every kind of skin day. Care and confidence can grow at the same time.",
        ],
      },
    ],
  },
];

export const getAuthor = (slug?: string) =>
  authors.find((author) => author.slug === slug);

export const getArticle = (slug?: string) =>
  articles.find((article) => article.slug === slug);
