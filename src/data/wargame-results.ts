import type { Round, MarketState } from '@/types';

const initialMarket: MarketState = {
  shares: [
    { name: 'Your Company', share: 18, color: '#10B981' },
    { name: 'Pfizer', share: 28, color: '#0093D0' },
    { name: 'Novartis', share: 22, color: '#0460A9' },
    { name: 'Roche', share: 20, color: '#003E7E' },
    { name: 'AbbVie', share: 12, color: '#071D49' },
  ],
};

export const demoRounds: Round[] = [
  {
    number: 1,
    marketState: {
      shares: [
        { name: 'Your Company', share: 22, color: '#10B981' },
        { name: 'Pfizer', share: 26, color: '#0093D0' },
        { name: 'Novartis', share: 21, color: '#0460A9' },
        { name: 'Roche', share: 19, color: '#003E7E' },
        { name: 'AbbVie', share: 12, color: '#071D49' },
      ],
    },
    responses: [
      {
        teamId: 'pfizer',
        summary:
          'Pfizer matches the price cut within 3 weeks for top 20 hospital accounts and increases sales rep deployment by 15% in overlapping territories.',
        fullResponse:
          "Pfizer's commercial team has activated its rapid response protocol. Within 21 days of the announcement, pricing adjustments are being pushed to the top 20 hospital systems that overlap with the competitor's target accounts. The sales force is being redeployed with 15% more coverage in key metropolitan areas.\n\nThe pricing match is selective — only the highest-volume accounts where patient switching risk is greatest. Pfizer is also accelerating its managed care contracting cycle, offering 3-year price guarantees to PBMs willing to maintain preferred formulary position.\n\nInternal analysis suggests this response will retain approximately 85% of at-risk patient volume, though at a meaningful margin cost of 8-10% in the affected segments.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "A direct competitor has launched an oral GLP-1 at 25% below our price point, targeting our exact patient population. This is the most significant competitive threat to our metabolic franchise in 3 years. Early signal from our field force suggests 3 of our top 10 hospital accounts have already requested pricing discussions.\n\nThe competitor's DTC campaign is gaining traction — Google Trends shows a 340% increase in searches for their brand name in the first 2 weeks. Our patient support program is reporting a 12% increase in calls from patients asking about switching.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Full price match across all channels.** Protects volume but costs ~$1.2B annually in revenue. Signals to the market that we compete on price, which could trigger a race to the bottom.\n\n**Option B: Selective match for top 20 accounts only.** Protects 65% of at-risk volume at 40% of the cost. Maintains pricing power in mid-tier accounts where the competitor hasn't reached yet.\n\n**Option C: Hold price + launch patient loyalty/support program.** Protects the brand premium but risks losing 15-20% of volume in the first 6 months. Bet on clinical differentiation and real-world evidence.\n\n**Option D: Aggressive bundling with diagnostics partner.** Create a comprehensive care package that the competitor can't easily replicate. Higher cost to serve but defensible moat.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "We're going with **Option B: Selective match for top 20 accounts** combined with accelerated managed care contracting.\n\nThis decision is driven by our core behavioral pattern: **high reaction speed (0.82)** means we won't wait and watch — we respond immediately. Our **high price aggression (0.78)** means we're willing to compete on price where it matters. But our **moderate risk tolerance (0.65)** means we won't bet the entire franchise on a full price war.\n\nThe selective approach lets us protect the accounts that matter most while preserving margin in accounts where we still have clinical differentiation advantages. We're also locking in PBM contracts now before the competitor can build enough real-world data to challenge our formulary position.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "In the next 90 days, we expect to retain 85% of patient volume in our top 20 accounts. The competitor will gain 3-4 percentage points of market share overall, primarily from accounts we've chosen not to defend.\n\nMargin impact: -8 to -10% in defended accounts, negligible in the rest of the portfolio. Net revenue impact: approximately -$480M annually, which is significantly less than the $1.2B cost of a full match.\n\nWe expect the competitor to respond in Round 2 by expanding their DTC campaign and potentially targeting our mid-tier accounts. We'll need to have our loyalty program ready by then.\n\n**Key risk:** If Novartis or Roche also cut prices in response, this becomes a three-way price war that could erode the entire market's profitability.",
          },
        ],
        sentiment: 'aggressive',
        confidence: 85,
        actions: [
          'Price match for top 20 hospital accounts within 21 days',
          'Increase sales rep deployment by 15% in overlapping territories',
          'Accelerate PBM contracting with 3-year price guarantees',
          'Launch competitive intelligence monitoring dashboard',
        ],
      },
      {
        teamId: 'novartis',
        summary:
          'Novartis holds price and launches an aggressive value-based outcomes contract targeting the same hospital systems, betting on clinical differentiation.',
        fullResponse:
          "Novartis is not matching the price cut. Instead, the company is deploying its value-based contracting playbook — offering outcomes-guaranteed agreements to the same hospital systems being targeted. The pitch: \"Our drug may cost more per pill, but we guarantee the clinical outcomes. If patients don't hit target endpoints, you pay nothing.\"\n\nThis approach leverages Novartis's deep investment in real-world evidence infrastructure. They have 3 years of outcomes data from 45,000 patients showing superior adherence and clinical endpoints compared to competitors.\n\nNovartis is also quietly accelerating enrollment in their Phase 3 trial for a next-generation oral formulation that could leapfrog the current competitive landscape entirely.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "A competitor has entered our space with an aggressive pricing strategy — 25% below current market rates. This is a direct challenge to our metabolic portfolio. However, our internal analysis suggests that price is not the primary decision driver for 60% of prescribers in this category.\n\nOur real-world evidence database shows that patients on our therapy have 23% better adherence at 12 months and 18% fewer hospitalizations. This clinical advantage is our moat — but only if we can effectively communicate it before the pricing narrative takes over.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Match the price cut.** Protects volume short-term but undermines our entire premium positioning strategy. We've spent 5 years building a value-based narrative — matching on price undoes that.\n\n**Option B: Value-based outcomes contracts.** Double down on clinical differentiation. Offer money-back guarantees based on real-world outcomes. Higher administrative cost but preserves premium positioning.\n\n**Option C: Accelerate next-gen pipeline disclosure.** Signal to the market that our current product is just the beginning. Create uncertainty about the competitor's long-term viability.\n\n**Option D: Strategic partnership for comprehensive care.** Bundle our drug with digital health monitoring and patient support to create an integrated offering that's harder to compare on price alone.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "We're choosing **Option B: Value-based outcomes contracts** as our primary response, with elements of Option C.\n\nOur **low price aggression (0.40)** means price wars are not our battlefield. Our **high innovation focus (0.88)** drives us toward solutions that leverage our scientific advantage. Our **moderate reaction speed (0.55)** means we take 4-6 weeks to respond — but when we do, it's a strategic response, not a reactive one.\n\nThe value-based contract approach turns the competitor's pricing advantage into a weakness: they're offering a cheaper drug, we're guaranteeing outcomes. For sophisticated hospital systems and payers, this is a more compelling proposition.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "We expect to lose 2-3 percentage points of market share in the first quarter as price-sensitive accounts switch. However, by month 6, we project stabilization as our outcomes data starts flowing back from the value-based contracts.\n\nThe key metric: we expect 70% of our top 30 accounts to sign value-based agreements within 90 days. These contracts effectively lock in 3-year relationships that are much harder for the competitor to displace than a simple price match.\n\nLonger-term: our next-generation formulation enters Phase 3 readout in 8 months. If successful, we leapfrog the current competitive dynamic entirely.\n\n**Key risk:** If the competitor's clinical data turns out to be comparable to ours, our premium positioning becomes harder to defend.",
          },
        ],
        sentiment: 'defensive',
        confidence: 72,
        actions: [
          'Launch value-based outcomes contracts for top 30 hospital systems',
          'Deploy outcomes data sales campaign highlighting clinical superiority',
          'Accelerate Phase 3 enrollment for next-gen formulation',
          'Brief analyst community on differentiation strategy',
        ],
      },
      {
        teamId: 'roche',
        summary:
          'Roche makes no pricing response. Instead, accelerates pipeline disclosure for a diagnostic-integrated treatment approach and signals long-term competitive intent.',
        fullResponse:
          "Roche is playing the long game. No pricing response, no commercial countermeasures. Instead, the company is making a strategic information play: accelerating the disclosure of clinical data from their diagnostic-integrated metabolic treatment program.\n\nThe message to the market: \"While others compete on price, we're building the future of precision treatment in this space.\" Roche is leveraging its unique diagnostics capability to position a companion diagnostic + drug combination that personalizes dosing based on patient biomarkers.\n\nThis approach signals to investors and prescribers that the current pricing war is a short-term distraction from the real competitive advantage: precision medicine integration.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "A new competitor has entered the metabolic space with aggressive pricing. Our commercial team reports minimal immediate impact — only 2% of our patient volume is at risk in the near term, primarily because our patient population skews toward more complex cases where clinical experience and diagnostics matter more.\n\nHowever, the longer-term signal is concerning. If this pricing strategy succeeds, it could shift prescriber behavior in our direction over 12-18 months. We need to think beyond the immediate quarter.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Reactive pricing adjustment.** Match or undercut. Not our style — we haven't competed on price in this category in 5 years.\n\n**Option B: Diagnostic moat strategy.** Accelerate our companion diagnostic program and create a treatment paradigm that requires our diagnostic platform. Nearly impossible for the competitor to replicate.\n\n**Option C: Pipeline signal.** Disclose Phase 2 data early to create market uncertainty about investing in current-generation treatments.\n\n**Option D: Wait and observe.** Monitor for 90 days. Our patient base is sticky and the immediate threat is limited.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "We're executing **Option B + C combined: Diagnostic moat with pipeline signal.**\n\nOur **low reaction speed (0.45)** means we don't do knee-jerk responses. Our **high innovation focus (0.82)** means we invest in structural advantages, not tactical ones. Our **moderate risk tolerance (0.55)** means we won't ignore the threat — but we'll respond on our terms.\n\nThe diagnostics-integrated approach creates a competitive moat that no pure-play pharma company can replicate. By accelerating our pipeline disclosure, we're also changing the market's time horizon — shifting the conversation from \"who has the cheapest drug today\" to \"who has the best treatment platform for tomorrow.\"",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "Short-term: We'll cede 1-2 percentage points of market share over the next 6 months. This is acceptable — our franchise in this space is built on complex patients, not volume.\n\nMedium-term: Our companion diagnostic submission to the FDA is 8 months away. Once approved, it creates a structural advantage: prescribers who adopt our diagnostic platform become embedded in our treatment ecosystem.\n\nThe pipeline signal will get attention from analysts and investors. We expect coverage initiation from 3-4 new analysts within 60 days, which helps the stock and signals competitive intent.\n\n**Key risk:** If our diagnostic program hits regulatory delays, we've signaled a strategy we can't deliver on. That would be worse than not signaling at all.",
          },
        ],
        sentiment: 'neutral',
        confidence: 68,
        actions: [
          'Accelerate companion diagnostic FDA submission timeline by 3 months',
          'Schedule investor day presentation focused on precision metabolics',
          'Publish Phase 2 interim data at upcoming medical congress',
          'No pricing changes — maintain current strategy',
        ],
      },
      {
        teamId: 'abbvie',
        summary:
          'AbbVie locks in 3-year exclusive contracts with top PBMs and launches a patient retention program, using its commercial machine to build defensive walls.',
        fullResponse:
          "AbbVie's response is pure commercial execution. Before the competitor can even build a managed care presence, AbbVie is moving to lock in exclusive or preferred access with the top PBMs and hospital systems through 3-year contracts with aggressive rebate structures.\n\nThe company is also deploying its patient support infrastructure — co-pay assistance programs, nurse educator networks, and adherence monitoring tools — to make switching away from their products as inconvenient as possible.\n\nThis isn't about innovation or pipeline. It's about using AbbVie's unmatched commercial machine to build walls around their patient base before the competitor can scale.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "A competitor has launched at 25% below market rates with a DTC campaign. Our immediate exposure is limited — our metabolic franchise represents 8% of total revenue, and our contracting position is strong. But we've seen this movie before with Humira biosimilars.\n\nThe playbook that protected Humira's $21B peak for 5 extra years is directly applicable here: lock in access, maximize switching costs, and make it commercially unattractive for payers to move away from us.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Aggressive contracting blitz.** 3-year exclusive deals with top PBMs and IDNs. High rebate cost but creates an impenetrable access barrier for 36 months.\n\n**Option B: Price match + volume incentives.** Match the competitor's price and add volume-based bonuses for accounts that maintain or grow our share.\n\n**Option C: Patient retention fortress.** Deploy full patient support suite — co-pay cards, nurse educators, adherence apps. Make switching psychologically and logistically difficult.\n\n**Option D: Ignore and focus on other priorities.** The metabolic space is only 8% of revenue. Focus resources on defending immunology instead.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "We're executing **Option A + C combined: Contracting blitz plus patient retention fortress.**\n\nOur **high price aggression (0.82)** means we're not afraid to spend on rebates to lock in position. Our **high reaction speed (0.75)** means we move within 2 weeks. Our **strong build-vs-buy bias toward acquisition/contracting (0.78)** means we'd rather buy market position than earn it through innovation. And our **low risk tolerance (0.48)** means we'd rather overspend on defense than risk losing position.\n\nThis is the Humira playbook applied to metabolics. It's expensive but proven. The competitor simply cannot match our contracting infrastructure — we have relationships with every major PBM and IDN built over 20 years.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "We expect to maintain 95%+ of our current patient base through the contracting wall strategy. The cost: approximately $600M in incremental rebates over 3 years, which is significant but manageable given the franchise value we're protecting.\n\nThe competitor will struggle to gain formulary access in our contracted accounts. Their DTC campaign will drive patient interest, but prescribers in our contracted systems will be incentivized to keep patients on our therapy.\n\nBy month 12, we expect the competitor's growth to plateau at 5-8% market share — enough to be a nuisance but not enough to threaten our position.\n\n**Key risk:** Regulatory scrutiny. The FTC has been increasingly interested in anti-competitive contracting practices. If our exclusive deals draw attention, it could force contract restructuring.",
          },
        ],
        sentiment: 'aggressive',
        confidence: 90,
        actions: [
          'Execute 3-year exclusive contracts with top 5 PBMs within 14 days',
          'Deploy enhanced co-pay assistance program ($0 patient cost)',
          'Activate nurse educator network in top 50 accounts',
          'Brief board on defensive spending authorization ($600M over 3 years)',
        ],
      },
    ],
  },
  {
    number: 2,
    marketState: {
      shares: [
        { name: 'Your Company', share: 25, color: '#10B981' },
        { name: 'Pfizer', share: 24, color: '#0093D0' },
        { name: 'Novartis', share: 20, color: '#0460A9' },
        { name: 'Roche', share: 19, color: '#003E7E' },
        { name: 'AbbVie', share: 12, color: '#071D49' },
      ],
    },
    responses: [
      {
        teamId: 'pfizer',
        summary:
          'Pfizer escalates with a "buy one, get one free" patient voucher program for competitive switches, targeting accounts where they lost ground in Round 1.',
        fullResponse:
          "Pfizer is doubling down. The initial selective price match slowed but didn't stop the competitive bleeding. Now they're launching a direct patient acquisition program — vouchers that effectively make the first 3 months free for patients switching from the competitor.\n\nThe commercial team is also rolling out a real-world evidence campaign, publishing 6-month outcomes data from their post-marketing studies to reinforce clinical credibility.\n\nInternally, Pfizer has activated its \"war room\" protocol — daily market share tracking, weekly pricing reviews, and executive-level visibility on competitive dynamics.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "Our Round 1 response held most of our top 20 accounts, but the competitor gained 4 points of overall market share. Their DTC campaign is outperforming expectations — consumer awareness is now at 45%, up from 12% pre-launch. More concerning: 3 of our \"safe\" mid-tier accounts have requested pricing discussions.\n\nThe competitor's strategy is working. They're using price as the wedge to get formulary access, then building clinical comfort through real-world experience. We need a more aggressive response.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Full market price match.** Accept the margin hit and compete on commercial execution and brand equity.\n\n**Option B: Patient voucher program.** Make switching TO us economically irresistible — 3 months free. Targets patients currently on the competitor's drug.\n\n**Option C: Co-marketing alliance.** Partner with a diagnostics company to bundle monitoring services, creating added value that justifies our price.\n\n**Option D: Pipeline acceleration.** Announce our next-gen formulation earlier than planned to create switching hesitancy.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "We're launching **Option B: Patient voucher program** targeting competitive switches.\n\nOur high reaction speed and price aggression compel us to escalate rather than wait. The voucher approach is tactically superior to a full price match because it's temporary (3 months), targetable (only competitive switches), and measurable. It also creates a powerful narrative: \"We're so confident in our drug that we'll let you try it free.\"\n\nWe're coupling this with an RWE data campaign to ensure that prescribers see our clinical evidence alongside the economic incentive.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "The voucher program should reverse 2-3 percentage points of share loss within 60 days. Historical precedent from our oncology franchise suggests patient voucher programs convert 40-50% of recipients into long-term patients.\n\nCost: approximately $200M in the first year. But the lifetime value of each converted patient is $45K, so we need to convert approximately 4,500 patients to break even.\n\nWe expect the competitor to respond with their own retention programs. This could escalate into a costly patient acquisition war — but that favors us given our larger commercial infrastructure and deeper pockets.",
          },
        ],
        sentiment: 'aggressive',
        confidence: 78,
        actions: [
          'Launch 3-month free voucher program for competitive switches',
          'Publish 6-month real-world evidence outcomes report',
          'Activate daily market share monitoring ("war room" protocol)',
          'Expand field force to cover 30 additional mid-tier accounts',
        ],
      },
      {
        teamId: 'novartis',
        summary:
          'Novartis signs 8 major health systems on outcomes-based contracts and announces positive Phase 3 interim data for their next-gen formulation, shifting the narrative.',
        fullResponse:
          "Novartis's value-based strategy is gaining traction. Eight major health systems have signed outcomes-guaranteed contracts, representing 35% of the addressable market. The early data from these contracts is positive — adherence rates are 28% higher than the market average.\n\nMore significantly, Novartis is dropping a competitive bombshell: positive interim data from their next-generation oral formulation trial, showing 40% greater efficacy with once-weekly dosing. This shifts the market conversation entirely — from \"who has the best price today\" to \"who has the best science for tomorrow.\"\n\nAnalyst upgrades followed within 48 hours.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "Our value-based contracting approach is working better than projected. We lost 2 points of market share as expected, but our contracted accounts are showing strong patient retention — 94% at 6 months vs. 78% market average.\n\nMeanwhile, the pricing war between the competitor and Pfizer is intensifying. Both are spending heavily on patient acquisition. This is exactly what we hoped for: while they fight on price, we're building structural clinical advantages.\n\nOur Phase 3 next-gen data is in — and it's strong. Time to change the conversation.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Expand value-based contracting.** Push for 50 health system contracts in the next 90 days.\n\n**Option B: Pipeline disclosure.** Announce Phase 3 interim data to shift market narrative.\n\n**Option C: Both A + B simultaneously.** Maximum strategic impact but requires significant organizational bandwidth.\n\n**Option D: Selective price reduction.** Modest 10% price cut to partially address the pricing gap while maintaining premium positioning.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "**Option C: Both expand contracting AND disclose pipeline data.**\n\nOur innovation-first orientation (0.88) makes the pipeline disclosure a natural move. Our moderate expansion appetite (0.75) supports aggressive contracting growth. And our higher risk tolerance (0.70) gives us confidence to make a big, multi-front move.\n\nThe timing is perfect: while Pfizer and the competitor are locked in a costly price war, we shift the entire market conversation to next-generation science. This is classic Novartis — compete on the axis we're strongest on.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "The pipeline disclosure will create a \"wait and see\" dynamic among prescribers considering switching. Why commit to a first-gen oral treatment when a significantly better option is 12-18 months away?\n\nWe expect the competitor's new patient starts to slow by 15-20% within 60 days of our announcement. The contracted health systems will serve as proof points — outcomes data from early contracts will fuel the next wave of signings.\n\nBy month 12, we project 22% market share (vs. current 20%), with a clear pathway to 28-30% when the next-gen product launches.\n\n**Key risk:** If the Phase 3 final data doesn't match interim results, we've created expectations we can't meet.",
          },
        ],
        sentiment: 'opportunistic',
        confidence: 76,
        actions: [
          'Sign 8 additional health system value-based contracts',
          'Present Phase 3 interim data at ENDO medical congress',
          'Brief top 20 institutional investors on pipeline strategy',
          'Expand outcomes research team by 30%',
        ],
      },
      {
        teamId: 'roche',
        summary:
          'Roche publishes companion diagnostic validation data showing 30% improvement in treatment matching, positioning themselves as the precision medicine leader.',
        fullResponse:
          "Roche is executing its diagnostics moat strategy. The company publishes data from a 15,000-patient study showing that patients who were treatment-matched using Roche's companion diagnostic had 30% better outcomes than those assigned treatments based on standard guidelines alone.\n\nThis is a paradigm-shifting argument: it doesn't matter whose drug you use — what matters is using the RIGHT drug for the RIGHT patient. And only Roche has the diagnostic platform to make that determination.\n\nRoche is simultaneously offering its diagnostic test for free to any health system willing to integrate it into their treatment protocol.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "The market is consumed by a pricing war that plays to our competitors' strengths, not ours. However, our companion diagnostic strategy is gaining traction — 12 major health systems have expressed interest in piloting our precision treatment approach.\n\nOur validation data is ready, and the results are compelling. The 30% improvement in outcomes through diagnostic-guided treatment selection is a category-defining finding.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Publish data and continue building slowly.** Lower risk, but we might miss the window while market attention is focused on pricing.\n\n**Option B: Publish data + free diagnostic offer.** Accelerate adoption by removing the cost barrier. Higher short-term cost but creates platform lock-in.\n\n**Option C: Partner with the competitor.** Offer our diagnostic to validate their patients too. Counterintuitive but builds diagnostic platform dominance.\n\n**Option D: Acquire a digital health company.** Add AI-driven treatment optimization to our diagnostic platform.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "**Option B: Publish data with free diagnostic offer.**\n\nOur innovation focus (0.82) supports leading with science. Our build-in-house preference (0.45) means we'll develop the platform ourselves rather than acquire. The free diagnostic offer is a calculated investment — each health system that adopts our platform becomes structurally tied to our ecosystem.\n\nThis move reframes the competitive landscape: it's not about whose drug is cheapest, it's about who can match the right patient to the right treatment. Only we can do that.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "We expect 25-30 health systems to adopt the free diagnostic program within 90 days. Each adoption creates a 2-3 year relationship as the diagnostic becomes embedded in treatment protocols.\n\nMarket share impact is modest in the short term — maybe +1 percentage point. But the strategic value is enormous: by the time our next-gen drug launches with a paired diagnostic, we'll have the infrastructure already in place at the point of care.\n\nThe pricing war between Pfizer and the competitor will continue to erode their margins while our margins stay intact.\n\n**Key risk:** If a competitor replicates our diagnostic approach, we lose the moat. Speed of adoption is critical.",
          },
        ],
        sentiment: 'neutral',
        confidence: 74,
        actions: [
          'Publish 15,000-patient companion diagnostic validation study',
          'Launch free diagnostic program for health system partners',
          'File supplemental FDA submission for expanded diagnostic indications',
          'Hire 50 diagnostic integration specialists for health system onboarding',
        ],
      },
      {
        teamId: 'abbvie',
        summary:
          'AbbVie reports 95% patient retention in contracted accounts and extends its defensive contracting to mid-tier health systems, choking off competitor market access.',
        fullResponse:
          "AbbVie's contracting wall strategy is delivering exactly as planned. In PBM-contracted accounts, patient retention is at 95%. The competitor has been unable to gain formulary access in any of AbbVie's exclusively contracted systems.\n\nNow AbbVie is extending the strategy downmarket — approaching mid-tier health systems and regional PBMs with similar exclusive contracting offers. The goal: make it physically impossible for the competitor to build commercial scale.\n\nAbbVie's board has approved an additional $300M in contracting incentives, viewing this as an investment in franchise protection rather than a cost.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "Our Round 1 contracting strategy is performing above expectations. The top 5 PBMs are locked in, and the competitor's formulary access in our contracted accounts is zero. Patient retention is 95%, well above the 85% we modeled.\n\nHowever, the competitor is gaining traction in uncontracted mid-tier accounts. If we don't extend our defensive perimeter, they'll build a base of 15-20% market share in these accounts — enough to fund a sustained competitive campaign.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Extend contracting to mid-tier.** Lock in another 100 accounts. Cost: $300M in additional rebates over 3 years.\n\n**Option B: Focus on patient experience.** Invest in adherence technology and patient support instead of more contracts.\n\n**Option C: Selective counter-attack.** Target the competitor's strongest accounts with aggressive pricing and service offers.\n\n**Option D: Maintain current position.** The top-tier defense is working. Mid-tier is not worth the incremental cost.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "**Option A: Extend contracting to mid-tier accounts.**\n\nOur defensive instinct (low risk tolerance: 0.48) demands that we close every possible avenue for competitive entry. Our high price aggression (0.82) means we're willing to pay for market position. And our commercial execution strength means we can deploy contracting offers to 100 mid-tier accounts faster than the competitor can build a sales force to serve them.\n\nThe $300M cost is significant but the board views it as franchise insurance. We're not just defending today's revenue — we're making it economically unviable for the competitor to ever reach scale in this market.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "With mid-tier contracting in place, we expect to limit the competitor's addressable market to approximately 20% of total patient volume — the uncontracted, price-sensitive accounts that are the least profitable anyway.\n\nOur total defensive investment now stands at $900M over 3 years. Against a franchise worth $4.2B annually, this represents a 7% cost of defense — well within acceptable parameters.\n\nThe competitor will be forced to either accept a niche position or dramatically increase their pricing concessions to break into contracted accounts. Either outcome favors us.\n\n**Key risk:** Antitrust. Our contracting practices are aggressive, and the FTC has signaled interest in pharmaceutical exclusionary contracting. A regulatory challenge could force restructuring.",
          },
        ],
        sentiment: 'aggressive',
        confidence: 92,
        actions: [
          'Extend exclusive contracting offers to 100 mid-tier health systems',
          'Board approves additional $300M in contracting incentives',
          'Deploy enhanced patient retention technology in all contracted accounts',
          'Engage regulatory counsel on antitrust risk assessment',
        ],
      },
    ],
  },
  {
    number: 3,
    marketState: {
      shares: [
        { name: 'Your Company', share: 27, color: '#10B981' },
        { name: 'Pfizer', share: 23, color: '#0093D0' },
        { name: 'Novartis', share: 21, color: '#0460A9' },
        { name: 'Roche', share: 18, color: '#003E7E' },
        { name: 'AbbVie', share: 11, color: '#071D49' },
      ],
    },
    responses: [
      {
        teamId: 'pfizer',
        summary:
          'Pfizer pivots strategy — announces partnership with a digital health platform to offer integrated treatment management, moving beyond pure price competition.',
        fullResponse:
          "After two rounds of escalating price-based competition, Pfizer is recognizing that the pricing war is unsustainable. The patient voucher program converted 3,200 patients but at $62K per conversion — above the $45K breakeven threshold.\n\nPfizer is pivoting to a hybrid strategy: maintaining competitive pricing but wrapping it in a digital health ecosystem. A partnership with a leading remote patient monitoring company adds continuous glucose monitoring, AI-driven dose optimization, and telehealth check-ins to the treatment package.\n\nThe message: \"We're not just selling a drug — we're selling managed outcomes at a competitive price.\"",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "Two rounds of price-based competition have cost us approximately $680M in margin erosion and voucher costs, while only partially stemming market share losses. We've gone from 28% to 24% share. The competitor continues to grow, now at 25%.\n\nMeanwhile, Novartis's pipeline announcement has created a new threat — prescribers are asking about next-gen options. Roche's diagnostic play is gaining attention. We're in a multi-front competitive situation that pure pricing can't solve.\n\nThe board wants a sustainable strategy, not an escalating spending war.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Continue price escalation.** Double the voucher budget and extend to 6 months free. Very expensive, questionable ROI.\n\n**Option B: Digital health partnership.** Wrap our drug in a comprehensive digital treatment platform. Differentiates on experience, not just price.\n\n**Option C: Strategic retreat.** Accept 22-23% share, protect margins, and redirect investment to pipeline.\n\n**Option D: Acquisition.** Buy a late-stage biotech with a differentiated metabolic asset to change the competitive dynamic.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "**Option B: Digital health partnership.**\n\nThis represents an evolution in our competitive strategy. Our high reaction speed served us well in Rounds 1 and 2, but it led to expensive tactical responses. Now we're applying our execution capability (strong execution focus) to a more sustainable model.\n\nThe digital health wrapper serves multiple purposes: it differentiates our offering from the competitor's price-only proposition, it creates switching costs (patients won't want to leave their monitoring ecosystem), and it generates real-world data that strengthens our clinical narrative.\n\nThis is Pfizer adapting — using our scale and partnership capability to compete on a new axis.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "The digital health integration will take 90 days to deploy at scale. In the interim, we maintain current pricing and voucher programs but stop escalating.\n\nBy month 12, we project stabilization at 23-24% market share with significantly better margins than under the pure price war scenario. The digital platform should reduce churn by 25% and increase lifetime patient value by 35%.\n\nThe broader competitive landscape is evolving: this market is moving from a price war to a value/ecosystem war. Pfizer's pivot ensures we're competing on the new battlefield, not the old one.\n\n**Key risk:** Execution speed. If the digital health integration takes longer than 90 days, we lose momentum and the competitor consolidates their gains.",
          },
        ],
        sentiment: 'opportunistic',
        confidence: 71,
        actions: [
          'Sign digital health partnership with remote monitoring platform',
          'Launch integrated treatment management program in top 30 accounts',
          'Phase out voucher program over 60 days (gradual taper)',
          'Redirect $400M from price competition to digital health investment',
        ],
      },
      {
        teamId: 'novartis',
        summary:
          'Novartis accelerates next-gen timeline, announcing FDA fast track designation and partnership with 3 major academic medical centers for launch preparation.',
        fullResponse:
          "Novartis is pressing its pipeline advantage. The FDA has granted Fast Track designation to their next-generation oral formulation based on the interim Phase 3 data. This accelerates the potential approval timeline by 6-9 months.\n\nSimultaneously, Novartis has signed partnerships with three prestigious academic medical centers to serve as early-launch sites, generating real-world data from day one of commercial availability. These partnerships also serve as powerful endorsement signals to the broader prescriber community.\n\nThe market narrative is shifting in Novartis's favor: while competitors are fighting over today's market, Novartis is building tomorrow's.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "Our dual strategy from Round 2 is working beautifully. The Phase 3 interim data announcement slowed competitive switching by an estimated 18%. Our value-based contracts now cover 40% of the addressable market with 93% renewal intent.\n\nThe competitive landscape is fracturing: Pfizer is pivoting to digital health, Roche is building a diagnostic moat, AbbVie is contracting defensively, and the new entrant is stuck in a price war. We're uniquely positioned to capture the next phase of this market.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Stay the course.** Value-based contracting + pipeline. Working well, don't change.\n\n**Option B: Accelerate next-gen launch.** Pursue FDA Fast Track, early partnerships. Higher execution risk but potential to be 12 months ahead of schedule.\n\n**Option C: Acquisitive expansion.** Buy a complementary metabolic asset to broaden the portfolio.\n\n**Option D: Preemptive pricing of next-gen.** Signal now that the next-gen product will be priced at parity with current-gen competitors, eliminating the pricing advantage they're currently enjoying.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "**Option B: Accelerate next-gen launch with academic partnerships.**\n\nOur innovation orientation (0.88) is in its element here. The Fast Track designation validates our science. The academic medical center partnerships serve dual purposes: launch infrastructure and clinical endorsement.\n\nOur risk tolerance (0.70) supports the accelerated timeline. Yes, compressing the launch by 6-9 months creates execution risk. But the competitive window is now — while everyone else is distracted by the current pricing war, we can build the launch infrastructure for the next generation.\n\nThis is Novartis at our best: letting science lead while competitors fight over price.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "The Fast Track designation will attract significant analyst and investor attention. We expect 2-3 price target upgrades within 30 days.\n\nThe academic medical center partnerships will generate early prescriber engagement — an estimated 500 KOLs (key opinion leaders) will be exposed to our next-gen data before launch, creating a natural advocacy network.\n\nAt month 12: we project 21% share (flat from current) with significantly stronger forward positioning. When the next-gen product launches in ~18 months, we target 30%+ share within the first year.\n\nThe current pricing war will have exhausted competitors' commercial budgets by then, while we've been investing in the future.\n\n**Key risk:** Phase 3 final data must confirm interim results. If it doesn't, the accelerated timeline backfires spectacularly.",
          },
        ],
        sentiment: 'opportunistic',
        confidence: 80,
        actions: [
          'Secure FDA Fast Track designation for next-gen formulation',
          'Sign launch partnerships with 3 top academic medical centers',
          'Expand value-based contracting to 50 total health systems',
          'Begin pre-launch KOL engagement program (500 physicians)',
        ],
      },
      {
        teamId: 'roche',
        summary:
          'Roche announces 30 health systems have adopted their diagnostic platform and reveals a precision dosing algorithm that reduces side effects by 40%.',
        fullResponse:
          "Roche's patience is paying off. The free companion diagnostic program has exceeded adoption projections — 30 health systems are now using the platform, covering approximately 25% of the addressable patient population.\n\nMore importantly, Roche has developed a precision dosing algorithm that uses diagnostic data to optimize individual patient dosing. Early data shows 40% fewer side effects and 22% better efficacy when dosing is personalized using Roche's algorithm.\n\nThis creates a powerful argument: regardless of which drug a patient is taking, better outcomes come from diagnostic-guided treatment. Roche is building the treatment infrastructure layer that sits above any individual drug.",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "Our diagnostic platform adoption is ahead of plan — 30 health systems vs. our 25-30 target. The free program removed the adoption barrier, and health systems are finding real clinical value in the treatment matching capability.\n\nThe precision dosing algorithm has produced unexpectedly strong results in our pilot program. This is a genuine breakthrough that could redefine how metabolic treatments are prescribed.\n\nThe competitive landscape is fragmenting, which plays to our advantage — each competitor is pursuing a different strategy, and none of them can replicate our diagnostic platform.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Scale diagnostic platform aggressively.** Push for 100 health systems by end of year. Heavy investment but creates dominant platform position.\n\n**Option B: Monetize the platform.** Start charging for the diagnostic platform, generating a new revenue stream.\n\n**Option C: License the dosing algorithm.** Allow other drug manufacturers to use our algorithm with their products. Counterintuitive but builds platform dominance.\n\n**Option D: Combine with drug launch.** Time the precision dosing announcement with our next-gen drug filing, creating a paired product strategy.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "**Option A + D combined: Scale the platform now, pair with drug launch later.**\n\nOur methodical approach (low reaction speed: 0.45) has been rewarded — we didn't rush into a price war, and now we have a differentiated position no competitor can match. Our innovation focus (0.82) drives us to maximize the precision dosing breakthrough.\n\nThe strategy is clear: build the largest possible diagnostic footprint now, while our drug launch is still 12-18 months away. By launch time, we want the treatment infrastructure already in place. Prescribers who are already using our diagnostic will be natural adopters of our paired drug.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "By month 12, we target 60 health systems on the diagnostic platform, covering 40% of the addressable market. This creates a structural advantage that will persist for years — health systems that adopt our diagnostic platform become embedded in our ecosystem.\n\nCurrent market share will hold at 18-19%. But the forward value of our diagnostic platform is estimated at $2-3B in incremental drug revenue over the next 5 years.\n\nThe competitive pricing war between the new entrant, Pfizer, and AbbVie will continue to erode their margins, while we invest in a fundamentally different competitive axis.\n\n**Key risk:** A tech company (Google Health, Apple) enters the diagnostic space with a consumer-facing alternative. Platform competition from outside pharma could disrupt our moat.",
          },
        ],
        sentiment: 'opportunistic',
        confidence: 77,
        actions: [
          'Scale diagnostic platform to 60 health systems by year-end',
          'Publish precision dosing algorithm results in New England Journal of Medicine',
          'File FDA submission for precision dosing companion diagnostic claim',
          'Begin integrated drug + diagnostic clinical trial design',
        ],
      },
      {
        teamId: 'abbvie',
        summary:
          "AbbVie's contracting fortress holds with 95% retention but faces FTC inquiry. Begins quietly exploring acquisition of a next-gen metabolic biotech.",
        fullResponse:
          "AbbVie's defensive strategy has been remarkably effective — but it's now facing external pressure. The FTC has opened a preliminary inquiry into AbbVie's exclusive contracting practices in the metabolic space, citing potential anti-competitive effects.\n\nWhile the legal team manages the regulatory response, AbbVie's strategy team is pivoting to the next phase: recognizing that contractual walls won't hold forever, they're exploring acquisition targets in the next-generation metabolic space. If you can't innovate your way to the future, you buy it.\n\nPatient retention remains at 95% in contracted accounts, but the conversation has shifted from \"how do we defend\" to \"how do we transition.\"",
        deliberation: [
          {
            phase: 'situation',
            title: "Here's what happened",
            content:
              "Our contracting fortress is holding — 95% retention, competitor locked out of all exclusively contracted accounts. But two developments have changed the strategic calculus:\n\n1. The FTC inquiry signals regulatory risk to our contracting strategy. Even a preliminary investigation creates uncertainty that affects renewal negotiations.\n\n2. Novartis's next-gen pipeline and Roche's diagnostic platform are creating future competitive threats that contracting alone can't address. Our current drug will face patent exposure in 4 years, and we don't have a next-gen answer.\n\nWe need to think beyond defense.",
          },
          {
            phase: 'options',
            title: 'Here are our options',
            content:
              "**Option A: Defend and extend.** Maintain contracting strategy, fight the FTC, extend patents. Classic AbbVie playbook.\n\n**Option B: Acquisition pivot.** Buy a next-gen metabolic biotech with a differentiated mechanism. Address the future threat directly.\n\n**Option C: Partnership with Roche.** License their diagnostic platform to improve our treatment outcomes. \"If you can't beat them, join them.\"\n\n**Option D: Graceful transition.** Accept gradual share erosion, maximize cash flows, reinvest in other therapeutic areas.",
          },
          {
            phase: 'decision',
            title: "Here's what we decided and why",
            content:
              "**Option B: Acquisition pivot**, with elements of Option A in the near term.\n\nOur high build-vs-buy orientation (0.78) makes acquisition the natural response to an innovation gap. Our low risk tolerance (0.48) means we'd rather buy a de-risked asset than build from scratch. And our commercial execution strength means we can out-launch any competitor once we have the right product.\n\nWe'll maintain the contracting fortress in the near term — it's still the most effective short-term defense. But we're actively screening acquisition targets in next-gen metabolic mechanisms: GLP-1/GIP dual agonists, amylin analogs, and novel oral formulations.",
          },
          {
            phase: 'expectation',
            title: "Here's what we expect to happen",
            content:
              "Near-term (6 months): contracting fortress holds. The FTC inquiry will take 12-18 months to resolve. We maintain 11-12% share with best-in-class margins due to minimal pricing concessions.\n\nMedium-term (12-18 months): we identify and close an acquisition, likely in the $5-10B range. Target: a Phase 3 or recently approved next-gen metabolic treatment that we can scale with our commercial machine.\n\nThe transition from defense to acquisition mirrors our Humira-to-Skyrizi playbook. Defend the current franchise while building/buying the future one. We've done this before.\n\n**Key risk:** Acquisition valuations in metabolics have increased 300% in the last 2 years. We may have to pay a significant premium, and overpaying is the #1 destroyer of pharmaceutical M&A value.",
          },
        ],
        sentiment: 'defensive',
        confidence: 84,
        actions: [
          'Engage FTC counsel and prepare regulatory response',
          'Screen 12 potential acquisition targets in next-gen metabolic space',
          'Maintain contracting fortress with modified terms to reduce antitrust risk',
          'Authorize M&A team to begin confidential due diligence on top 3 targets',
        ],
      },
    ],
  },
];

export { initialMarket };
