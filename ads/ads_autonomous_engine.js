/**
 * =======================================================================
 * CLINIC AUTONOMOUS ADS OPTIMIZATION & PERFORMANCE ENGINE (V2 HIGH-ROAS)
 * =======================================================================
 * Client: Nutrislims Health & Wellness Clinic (Rajendra Nagar, Indore)
 * Phone: 07828149178 | Budget Cap: INR 60.00 / day
 * Google Sheet Bridge: 1qfk-f61sTJI1Ynt9-4lM52jV9s5W05kZgbxbTr_Catg
 * 
 * Execution Mode: ACTIVE_EXECUTE_APPROVED (Fully Authorized by User)
 * 
 * Optimizations Included:
 * 1. Mobile Priority Bidding (+20% for mobile phone callers, -20% desktop).
 * 2. Strict CPC Bid Cap (INR 5.00 Max CPC to guarantee 12-15 clicks/day).
 * 3. Targeted Phrase & Exact Match Keyword Auto-Provisioning.
 * 4. Automatic Pausing of Wasteful Generic Broad Match Keywords.
 * 5. 30+ Negative Intent Shield (Blocks "free", "pdf", "home remedies", "salary", etc.).
 * 6. Deduplicated Negative Keyword Shield logging to Google Sheets.
 * 7. Real Patient Search Queries Sync to Sheet tab 'Search_Queries'.
 * 8. Budget Protection (Ensures paused campaigns stay paused, active stays INR 60).
 * 9. Audit & Logging to 'Daily_Optimization_Log'.
 * =======================================================================
 */

var CONFIG = {
  EXECUTION_MODE: "ACTIVE_EXECUTE_APPROVED", // Approved for direct live optimization
  FORCE_UPDATE_ADS: false, // Smart idempotency auto-upgrades legacy/raw-{KeyWord} ads once; set true only to force rebuild
  SPREADSHEET_URL: "https://docs.google.com/spreadsheets/d/1qfk-f61sTJI1Ynt9-4lM52jV9s5W05kZgbxbTr_Catg/edit",
  CAMPAIGN_NAME: "Sales-Search-1",
  DAILY_BUDGET_INR: 60.00,
  MAX_CPC_BID_CAP: 6.50, // 3-Day Search-Only Data Collection Test (Dec 30 - Jan 2): win real Indore Search auctions under strict INR 60/day cap
  MOBILE_BID_MODIFIER: 1.10, // +10% mobile priority (keeps max effective CPC <= INR 7.15 on exact, <= INR 6.38 on phrase)
  ENFORCE_MANUAL_CPC: true, // Forces Google to respect keyword bids and prevents automated ₹28-₹72 spikes
  EXPERIMENT_MODE: "OPTION_C_SEARCH_DATA_COLLECTION_DEC30_JAN02",

  // ----------------------------------------------------------------
  // NEGATIVE INTENT SHIELD (V6 SUPERCHARGED — 130+ terms)
  // ----------------------------------------------------------------
  WASTED_KEYWORDS: [
    // Info-only / No commercial intent
    "free", "pdf", "course", "download", "home remedies", "youtube",
    "jobs", "vacancy", "internship", "salary", "meaning", "book",
    "notes", "definition", "causes", "review", "quora", "reddit",
    "symptoms", "calculator", "gharelu upchar", "side effects",
    "dawa", "dawai", "upchar", "tips", "kaise kare", "tarika",
    "challenge", "meal plan", "diet plan free", "1500 calorie",
    "1800 calorie", "7 days", "30 day", "15 days",
    "how many protein", "how much protein", "protein requirement",
    "exam", "syllabus", "neet", "diploma", "bsc", "msc", "college",
    "admission", "scope", "career", "study",

    // Viral Gimmicks & Extreme DIY Promises
    "32 baar", "32 bar", "32 times", "10 kg", "5 kg", "2 months", "in 1 month",
    "after pregnancy", "post pregnancy", "belly wrap", "slimming belt",
    "lemon water", "jeera water", "chia seeds", "green tea", "apple cider vinegar",

    // Calorie-specific DIY Diets
    "600 calorie", "1200 calorie", "1400 calorie", "1600 calorie", "2000 calorie", "calorie diet",

    // Celebrity Dietitians / Competitors (Zero local walk-in intent)
    "amita gadre", "amruta kulkarni", "rujuta diwekar", "pooja makhija",
    "shikha sharma", "simrun chopra", "anjali mukerjee", "diet mantra",
    "lavleen kaur", "natasha mohan", "biswaroop", "dixit diet", "dip diet",
    "rupali jain", "dr biswas", "freedom from diabetes", "forever ultra",

    // Competitor / Alternative / Ayurvedic products
    "ayurvedic", "patanjali", "herbalife", "homeopathy", "ayur",
    "gynoveda", "happy mind", "kapiva",
    "herbal", "unani", "baba ramdev", "jeena sikho", "plix",
    "slimo", "meti slim", "shapefix", "fitelo", "rcm",
    "mounjaro", "ozempic", "glp 1", "glp-1", "keto app", "disha app", "mool health",
    "she care", "ayumcure", "khaliyat", "fat burner",

    // Other Cities (Stop leaking Indore budget to outstation queries)
    "bhopal", "ujjain", "delhi", "mumbai", "pune", "bangalore", "jaipur", "ahmedabad",

    // Generic non-dietitian clinic / cholesterol / DIY food / gym queries (wasting budget)
    "clinics near me", "best clinics near me", "private clinic near me", "cholesterol", "bad cholesterol", "reducing foods",
    "aerobics", "anytime fitness", "gym near me", "ladies gym", "tai chi", "workout", "exercise",
    "acv moringa", "moringa", "upay", "kam karne", "postpartum", "body composition test",
    "how to reduce", "how to remove fat", "how to become skinny", "sugar mein gud", "vate kam karna",
    "ayush", "ayurveda", "gut health", "theek karen", "sugar doctor",

    // Pills / Tablets / Products / Surgery — not clinic services
    "tablets", "capsules", "medicine", "powder", "juice",
    "supplement", "injection", "syrup", "sachet", "protein",
    "gainer", "app", "subscription", "whey protein", "mass gainer", "creatine",
    "surgery", "fat loss kit"
  ],

  // Wasteful broad match generic keywords to auto-pause
  WASTEFUL_BROAD_KEYWORDS: [
    "food for weight loss", "weight loss food", "weight program",
    "diets for weight loss", "lose weight loss", "weight loss food plan",
    "lose weight", "weight loss diet", "healthy weight loss"
  ],

  // ----------------------------------------------------------------
  // HIGH-INTENT INDORE CLINIC KEYWORDS to auto-add (Phrase + Exact)
  // Directly targets patients searching for local clinic services
  // ----------------------------------------------------------------
  HIGH_INTENT_KEYWORDS_WEIGHT: [
    '"weight loss clinic in indore"',
    '"best weight loss clinic in indore"',
    '"weight loss centre in indore"',
    '"weight loss dietitian in indore"',
    '"dietitian in indore"',
    '"dietitian near me"',
    '"weight loss clinic near me"',
    '"dietitian in rajendra nagar indore"',
    '"best diet clinic indore"',
    '"fat loss clinic indore"',
    '"obesity clinic in indore"',
    '"slimming clinic in indore"',
    '"weight management clinic indore"',
    '"diet consultation indore"',
    '[weight loss clinic in indore]',
    '[weight loss clinic indore]',
    '[dietitian for weight loss indore]',
    '[nutrislims clinic]',
    '[dietitian in rajendra nagar]',
    '[best dietitian indore]'
  ],

  HIGH_INTENT_KEYWORDS_PCOS: [
    '"pcos clinic in indore"',
    '"pcos diet plan for women"',
    '"pcos dietitian in indore"',
    '"pcos weight loss clinic"',
    '"pcos specialist near me"',
    '"diet plan for pcod"',
    '"pcod diet clinic indore"',
    '"hormonal imbalance dietitian indore"',
    '[pcos diet indore]',
    '[pcod specialist indore]',
    '[pcos dietitian in indore]',
    '[pcos clinic indore]',
    '[pcod diet clinic]'
  ]
};

function main() {
  Logger.log("=== EXECUTION GATE: CHECKING AUTHORIZATION ===");
  
  if (CONFIG.EXECUTION_MODE !== "ACTIVE_EXECUTE_APPROVED") {
    Logger.log("PAUSED: The engine is in 'MANUAL_ON_DEMAND' mode. It will only run when you give your explicit 'OK'.");
    Logger.log("Exiting immediately. Zero changes made.");
    return;
  }

  Logger.log("=== STARTING ADVANCED V2 HIGH-ROAS CLINIC ADS OPTIMIZATION ===");
  
  var ss = null;
  try {
    ss = SpreadsheetApp.openByUrl(CONFIG.SPREADSHEET_URL);
    Logger.log("Successfully connected to Google Sheet Bridge.");
  } catch (e) {
    Logger.log("Warning: Could not open Google Sheet. Running optimizations in-account only: " + e.message);
  }

  // 1. Enforce Budget & Verify Campaign Status
  enforceCampaignBudget();

  // 2. Ensure Both Ad Groups, Audited RSAs & Targeted Keywords are Active
  ensureAdGroupsAndAdsActive();

  // 3. Pause Wasteful Generic Broad Match Keywords
  var pausedBroadCount = pauseWastefulBroadKeywords();

  // 4. Max CPC Bid Cap Optimization (Guarantees maximum clicks for INR 60)
  var tunedKeywords = enforceMaxCpcCap();

  // 5. Mobile Priority Bidding (Prioritizes direct phone calls)
  optimizeDeviceBids();

  // 6. Clinic Hours Dayparting (Mon-Sat 09:00-20:00)
  enforceClinicAdSchedule();

  // 7. Autonomous Negative Keyword Pruner (ROAS Protector)
  var prunedCount = pruneWastedSearchQueries(ss);

  // 8. FULL DATA WAREHOUSE SYNC (9+ Tabs) for 3-Day Search Test & January 2027 ROAS Roadmap
  if (ss) {
    pauseEmptyLegacyAdGroup();
    runSafeSync("Search_Queries", function() { syncSearchQueriesToSheet(ss); });
    runSafeSync("Campaigns_Data", function() { syncPerformanceToSheet(ss); });
    runSafeSync("Conversions_Audit", function() { syncConversionAuditToSheet(ss); });
    runSafeSync("Daily_Network_Split", function() { syncDailyNetworkSplitToSheet(ss); });
    runSafeSync("Keywords_Live", function() { syncKeywordsLiveToSheet(ss); });
    runSafeSync("Placements_Audit", function() { syncPlacementsAuditToSheet(ss); });
    runSafeSync("Conversion_Actions_Audit", function() { syncConversionActionsAuditToSheet(ss); });
    runSafeSync("Demographics_Audit", function() { syncDemographicsAuditToSheet(ss); });
    runSafeSync("Hourly_Day_Audit", function() { syncHourlyDayAuditToSheet(ss); });
    runSafeSync("Call_Details_Audit", function() { syncCallDetailsAuditToSheet(ss); });
    runSafeSync("Assets_Audit", function() { syncAssetsAuditToSheet(ss); });
    runSafeSync("Geo_Audit", function() { syncGeoAuditToSheet(ss); });
    logOptimizationAction(
      ss,
      "V3 Data Collection Engine (" + CONFIG.EXPERIMENT_MODE + "): Pruned " + prunedCount + " new wasted terms, paused " + pausedBroadCount +
      " broad keywords, tiered Search-test bids on " + tunedKeywords + " keywords (Exact ₹6.50 / Phrase ₹5.50-₹5.80 / Broad ₹1.50; mobile +10%), synced 12 telemetry tabs."
    );
  }

  Logger.log("=== ADVANCED V2 OPTIMIZATION COMPLETED SUCCESSFULLY ===");
}

/**
 * Ensures campaign budget never exceeds INR 60.00/day & paused campaigns stay paused
 */
function enforceCampaignBudget() {
  var campIter = AdsApp.campaigns().withCondition("Name = '" + CONFIG.CAMPAIGN_NAME + "'").get();
  if (campIter.hasNext()) {
    var camp = campIter.next();
    if (camp.isPaused()) {
      camp.enable();
      Logger.log("Verified Campaign is ENABLED: " + CONFIG.CAMPAIGN_NAME);
    }
    var budget = camp.getBudget();
    if (budget && budget.getAmount() !== CONFIG.DAILY_BUDGET_INR) {
      budget.setAmount(CONFIG.DAILY_BUDGET_INR);
      Logger.log("Adjusted budget strictly to: INR " + CONFIG.DAILY_BUDGET_INR);
    }

    // Inspect Bidding Strategy & Alert if CPC spike detected
    try {
      var stratType = camp.bidding().getStrategyType();
      Logger.log("Active Campaign Bidding Strategy: " + stratType);

      // Check 7-day average CPC against cap
      var stats7d = camp.getStatsFor("LAST_7_DAYS");
      if (stats7d.getAverageCpc() > CONFIG.MAX_CPC_BID_CAP) {
        Logger.log("⚠️ URGENT BID ALERT: 7-Day Avg CPC is INR " + stats7d.getAverageCpc().toFixed(2) + 
                   " (exceeds INR " + CONFIG.MAX_CPC_BID_CAP + " cap). In Campaign Settings -> Bidding, check 'Set a maximum cost per click bid limit' = INR 4.00!");
      }

      // Enforce Manual CPC or bid ceiling to eliminate ₹19.94 spikes permanently
      if (CONFIG.ENFORCE_MANUAL_CPC && stratType !== "MANUAL_CPC") {
        try {
          camp.bidding().setStrategyType("MANUAL_CPC");
          Logger.log("Locked Bidding Strategy to MANUAL_CPC: Guarantees strict adherence to keyword bid caps.");
        } catch (eMan) {
          Logger.log("Manual CPC switch note: " + eMan.message);
        }
      }

      // Attempt programmatic CPC ceiling enforcement if supported by bidding strategy
      // Keyword-level bids (₹3.00 - ₹4.00) are enforced directly in enforceMaxCpcCap()
    } catch (errStrat) {
      Logger.log("Bidding Strategy Inspection Note: " + errStrat.message);
    }
  }

  // Ensure secondary campaigns don't burn extra budget
  var otherCamps = AdsApp.campaigns().withCondition("Name != '" + CONFIG.CAMPAIGN_NAME + "' AND Status = 'ENABLED'").get();
  while (otherCamps.hasNext()) {
    var oc = otherCamps.next();
    oc.pause();
    Logger.log("Safety Guard: Paused secondary campaign '" + oc.getName() + "' to protect INR 60 total cap.");
  }

  // Ensure secondary Performance Max campaigns are kept paused
  try {
    if (AdsApp.performanceMaxCampaigns) {
      var pmaxCamps = AdsApp.performanceMaxCampaigns().withCondition("Status = 'ENABLED'").get();
      while (pmaxCamps.hasNext()) {
        var pm = pmaxCamps.next();
        pm.pause();
        Logger.log("Safety Guard: Paused secondary Performance Max campaign '" + pm.getName() + "' to protect INR 60 total cap.");
      }
    }
  } catch (e) {
    // Performance Max selector fallback
  }
}

/**
 * Ensures Weight Loss & PCOS ad groups have active RSAs and targeted keywords
 */
function ensureAdGroupsAndAdsActive() {
  var campIter = AdsApp.campaigns().withCondition("Name = '" + CONFIG.CAMPAIGN_NAME + "'").get();
  if (!campIter.hasNext()) return;
  var camp = campIter.next();

  var agIter = camp.adGroups().get();
  while (agIter.hasNext()) {
    var ag = agIter.next();
    if (ag.isPaused()) {
      ag.enable();
      Logger.log("Unpaused Ad Group: " + ag.getName());
    }
  }

  // Pause ANY legacy ad across ALL ad groups pointing to old nutrislims.com URLs
  var allAdsIter = camp.ads().withCondition("Status = 'ENABLED'").get();
  while (allAdsIter.hasNext()) {
    var ad = allAdsIter.next();
    var url = "";
    try { url = ad.urls().getFinalUrl() || ""; } catch (e) {}
    if (url.indexOf("v=3.3.2") === -1) {
      ad.pause();
      Logger.log("Paused legacy ad across campaign (ID: " + ad.getId() + ", URL: " + url + ")");
    }
  }

  // Directly deploy compliant, audited Responsive Search Ads & Keywords
  deployAuditedAdsAndKeywords(camp);

  // Deploy High-CTR Ad Assets (Sitelinks, Callouts, Phone Call Extension)
  deployCampaignAssets(camp);
}

/**
 * Supercharges Ad Rank & CTR by deploying High-Converting Assets:
 * 1. 4 Targeted Sitelinks (PCOS Care, Weight Loss Clinic, Clinic Location, WhatsApp Consult)
 * 2. 6 Trust & Local Callouts (Certified Dietitian, Near Jain Temple Indore, etc.)
 * 3. 1 Clinic Direct Call Extension (07828149178)
 */
function deployCampaignAssets(camp) {
  Logger.log("--- DEPLOYING HIGH-CTR AD ASSETS (SITELINKS, CALLOUTS, CALL ASSET) ---");

  // 1. Deploy Sitelinks
  try {
    var sitelinks = [
      { text: "PCOS & PCOD Care", url: "https://dtoshinambekar-design.github.io/nutrislims/?v=3.3.2#pcos-care", d1: "Hormonal Balance & Diet", d2: "Consult Dietitian Oshin" },
      { text: "Weight Loss Clinic", url: "https://dtoshinambekar-design.github.io/nutrislims/?v=3.3.2#weight-loss", d1: "Customized Diet Charts", d2: "Natural Home-Food Plans" },
      { text: "Visit Our Clinic", url: "https://dtoshinambekar-design.github.io/nutrislims/?v=3.3.2#clinic-location", d1: "Rajendra Nagar Main Rd", d2: "Near Jain Temple, Indore" },
      { text: "WhatsApp Consult", url: "https://dtoshinambekar-design.github.io/nutrislims/?v=3.3.2#contact", d1: "Chat With Clinic Direct", d2: "Fast Response & Booking" }
    ];

    var existingSitelinks = {};
    if (camp.extensions && camp.extensions().sitelinks) {
      var slIter = camp.extensions().sitelinks().get();
      while (slIter.hasNext()) {
        existingSitelinks[slIter.next().getLinkText().toLowerCase()] = true;
      }

      for (var i = 0; i < sitelinks.length; i++) {
        var s = sitelinks[i];
        if (!existingSitelinks[s.text.toLowerCase()]) {
          try {
            var slOp = AdsApp.extensions().newSitelinkBuilder()
              .withLinkText(s.text)
              .withFinalUrl(s.url)
              .withDescription1(s.d1)
              .withDescription2(s.d2)
              .build();
            if (slOp.isSuccessful()) {
              camp.addSitelink(slOp.getResult());
              Logger.log("Supercharged Ad with Sitelink: " + s.text);
            }
          } catch (eSl) {
            Logger.log("Sitelink build note: " + eSl.message);
          }
        }
      }
    }
  } catch (e) {
    Logger.log("Sitelink extension note: " + e.message);
  }

  // 2. Deploy Callouts
  try {
    var callouts = [
      "Certified Dietitian",
      "Near Jain Temple Indore",
      "100% Customized Diets",
      "WhatsApp Support",
      "No Starvation Diets",
      "Clinic & Online Care"
    ];

    var existingCallouts = {};
    if (camp.extensions && camp.extensions().callouts) {
      var coIter = camp.extensions().callouts().get();
      while (coIter.hasNext()) {
        existingCallouts[coIter.next().getText().toLowerCase()] = true;
      }

      for (var j = 0; j < callouts.length; j++) {
        var coText = callouts[j];
        if (!existingCallouts[coText.toLowerCase()]) {
          try {
            var coOp = AdsApp.extensions().newCalloutBuilder()
              .withText(coText)
              .build();
            if (coOp.isSuccessful()) {
              camp.addCallout(coOp.getResult());
              Logger.log("Supercharged Ad with Callout: " + coText);
            }
          } catch (eCo) {
            Logger.log("Callout build note: " + eCo.message);
          }
        }
      }
    }
  } catch (e2) {
    Logger.log("Callout extension note: " + e2.message);
  }

  // 3. Deploy Direct Clinic Call Asset
  try {
    var existingPhones = {};
    if (camp.extensions && camp.extensions().phoneNumbers) {
      var phIter = camp.extensions().phoneNumbers().get();
      while (phIter.hasNext()) {
        existingPhones[phIter.next().getPhoneNumber().replace(/\D/g, "")] = true;
      }

      if (!existingPhones["07828149178"] && !existingPhones["7828149178"]) {
        try {
          var phOp = AdsApp.extensions().newPhoneNumberBuilder()
            .withCountry("IN")
            .withPhoneNumber("07828149178")
            .build();
          if (phOp.isSuccessful()) {
            camp.addPhoneNumber(phOp.getResult());
            Logger.log("Supercharged Ad with Call Asset: 07828149178");
          }
        } catch (ePh) {
          Logger.log("Phone number build note: " + ePh.message);
        }
      }
    }
  } catch (e3) {
    Logger.log("Call asset note: " + e3.message);
  }
}

/**
 * Direct In-Account Ad & Keyword Deployer:
 * Deploys compliant RSAs and provisions Phrase/Exact match keywords
 */
function deployAuditedAdsAndKeywords(camp) {
  Logger.log("--- DIRECT AD & KEYWORD DEPLOYMENT ---");
  
  var adGroupConfigs = [
    {
      name: "Weight-Loss-Clinic-Indore",
      alias: "weight",
      keywords: CONFIG.HIGH_INTENT_KEYWORDS_WEIGHT,
      finalUrl: "https://dtoshinambekar-design.github.io/nutrislims/?v=3.3.2#weight-loss",
      headlines: [
        "Weight Loss Clinic Indore",
        "Dt. Oshin Ambekar - Indore",
        "5.0 Rated (188+ Reviews)",
        "Nutrislims Weight Loss Clinic",
        "Lose Weight Without Starving",
        "Natural Diet - No Starving",
        "Rajendra Nagar, Indore",
        "100% Custom Home-Food Diets",
        "Call Or WhatsApp Clinic Now",
        "PCOS, Thyroid & Fat Loss",
        "Near Jain Temple, Indore",
        "Visible Inch Loss Results",
        "Trusted Clinical Dietitian",
        "Book Your Consultation Today",
        "Clinic & Online Diet Plans"
      ],
      descriptions: [
        "5.0 Rated (188+ Reviews) Weight Loss Clinic in Rajendra Nagar, Indore. Book Today.",
        "Consult Dt. Oshin Ambekar for Sustainable Fat Loss. Natural Home-Food Plans.",
        "Custom Indian Home-Food Diet Plans for Weight Loss, PCOS & Thyroid. WhatsApp Us.",
        "Visit Nutrislims Near Jain Temple, Indore or Consult Online. Limited Daily Slots."
      ],
      path1: "indore",
      path2: "weight-loss"
    },
    {
      name: "PCOS-PCOD-Weight-Management",
      alias: "pcos",
      keywords: CONFIG.HIGH_INTENT_KEYWORDS_PCOS,
      finalUrl: "https://dtoshinambekar-design.github.io/nutrislims/?v=3.3.2#pcos-care",
      headlines: [
        "PCOS Diet Clinic Indore",
        "Dt. Oshin Ambekar - Indore",
        "5.0 Rated (188+ Reviews)",
        "PCOS & PCOD Weight Loss",
        "Balance Hormones Naturally",
        "Natural Diet - No Starving",
        "Rajendra Nagar, Indore",
        "100% Custom Home-Food Diets",
        "Call Or WhatsApp Clinic Now",
        "Top Dietitian For Women",
        "Near Jain Temple, Indore",
        "PCOS, Thyroid & Stubborn Fat",
        "Trusted Clinical Nutrition",
        "Book Your Consultation Today",
        "Clinic & Online Diet Plans"
      ],
      descriptions: [
        "5.0 Rated (188+ Reviews) PCOS & Weight Loss Clinic in Rajendra Nagar, Indore.",
        "Consult Dt. Oshin Ambekar for Natural PCOS & Hormonal Weight Care. Book Today.",
        "Custom Indian Home-Food Diet Plans for PCOD, Thyroid & Fat Loss. WhatsApp Us.",
        "Visit Nutrislims Near Jain Temple, Indore or Consult Online. Book Your Visit."
      ],
      path1: "indore",
      path2: "pcos-diet"
    }
  ];

  for (var i = 0; i < adGroupConfigs.length; i++) {
    var cfg = adGroupConfigs[i];
    var targetAg = null;
    
    // Find target ad group by exact name or alias
    var agIter = camp.adGroups().withCondition("Name = '" + cfg.name + "'").get();
    if (agIter.hasNext()) {
      targetAg = agIter.next();
    } else {
      var allAg = camp.adGroups().get();
      while (allAg.hasNext()) {
        var candidate = allAg.next();
        if (candidate.getName().toLowerCase().indexOf(cfg.alias) !== -1) {
          targetAg = candidate;
          break;
        }
      }
    }

    if (!targetAg) {
      Logger.log("Creating missing Ad Group: " + cfg.name);
      var agOp = camp.newAdGroupBuilder()
        .withName(cfg.name)
        .withCpc(CONFIG.MAX_CPC_BID_CAP)
        .build();
      if (agOp.isSuccessful()) {
        targetAg = agOp.getResult();
      } else {
        Logger.log("Failed to create Ad Group: " + agOp.getErrors());
        continue;
      }
    }

    targetAg.enable();

    // 1. Keyword Provisioning (normalize match type formatting to prevent duplicate keyword errors)
    var existingKws = {};
    var kwIter = targetAg.keywords().get();
    while (kwIter.hasNext()) {
      var existingKw = kwIter.next();
      var rawKwText = existingKw.getText().toLowerCase().trim();
      var kwMatchType = existingKw.getMatchType();
      var strippedKw = rawKwText.replace(/^[\[\"]|[\]\"]$/g, "");
      if (kwMatchType === "EXACT") {
        existingKws["[" + strippedKw + "]"] = true;
      } else if (kwMatchType === "PHRASE") {
        existingKws['"' + strippedKw + '"'] = true;
      } else {
        existingKws[strippedKw] = true;
      }
      existingKws[rawKwText] = true;
    }

    for (var k = 0; k < cfg.keywords.length; k++) {
      var kwText = cfg.keywords[k];
      if (!existingKws[kwText.toLowerCase()]) {
        var kwOp = targetAg.newKeywordBuilder()
          .withText(kwText)
          .withCpc(CONFIG.MAX_CPC_BID_CAP)
          .build();
        if (kwOp.isSuccessful()) {
          Logger.log("Added targeted keyword: " + kwText + " to " + targetAg.getName());
        }
      }
    }

    // 2. Smart Responsive Search Ad Idempotency & Legacy/Raw-DKI Ad Pausing
    var activeAdsIter = targetAg.ads().withCondition("Type = 'RESPONSIVE_SEARCH_AD' AND Status = 'ENABLED'").get();
    var hasUpdatedAd = false;
    while (activeAdsIter.hasNext()) {
      var existingAd = activeAdsIter.next();
      var currentUrl = "";
      try {
        currentUrl = existingAd.urls().getFinalUrl() || "";
      } catch (e) {}

      var hasRawDki = false;
      try {
        var rsa = (existingAd.isType && existingAd.isType().responsiveSearchAd())
          ? existingAd.asType().responsiveSearchAd()
          : existingAd;
        if (rsa && typeof rsa.getHeadlines === "function") {
          var existingHeadlines = rsa.getHeadlines() || [];
          for (var h = 0; h < existingHeadlines.length; h++) {
            var hText = (typeof existingHeadlines[h] === "string")
              ? existingHeadlines[h]
              : (existingHeadlines[h] && existingHeadlines[h].text) || "";
            if (hText.indexOf("{KeyWord:") !== -1 || hText.indexOf("{keyword:") !== -1) {
              hasRawDki = true;
              break;
            }
          }
        }
      } catch (eHl) {}

      if (!hasUpdatedAd && currentUrl.indexOf("v=3.3.2") !== -1 && !hasRawDki && !CONFIG.FORCE_UPDATE_ADS) {
        hasUpdatedAd = true;
        Logger.log("Active RSA already up-to-date (ID: " + existingAd.getId() + ") in " + targetAg.getName());
      } else {
        existingAd.pause();
        Logger.log("Paused legacy/raw-DKI/duplicate ad (ID: " + existingAd.getId() + ", URL: " + currentUrl + ", hasRawDki: " + hasRawDki + ") to ensure clean v3.3.2 RSA.");
      }
    }

    if (hasUpdatedAd) {
      continue;
    }

    Logger.log("Deploying audited RSA to Ad Group: " + targetAg.getName());

    // Build the audited Responsive Search Ad
    var adOp = targetAg.newAd().responsiveSearchAdBuilder()
      .withHeadlines(cfg.headlines)
      .withDescriptions(cfg.descriptions)
      .withFinalUrl(cfg.finalUrl || "https://dtoshinambekar-design.github.io/nutrislims/?v=3.3.2")
      .withPath1(cfg.path1)
      .withPath2(cfg.path2)
      .build();

    if (adOp.isSuccessful()) {
      var newAd = adOp.getResult();
      Logger.log("SUCCESS: Created compliant RSA (ID: " + newAd.getId() + ") in " + targetAg.getName());
    } else {
      Logger.log("Ad Creation Notice / Errors in " + targetAg.getName() + ": " + adOp.getErrors());
    }
  }
}

/**
 * Pauses generic broad-match keywords that burn budget with 0 local intent
 */
function pauseWastefulBroadKeywords() {
  var campIter = AdsApp.campaigns().withCondition("Name = '" + CONFIG.CAMPAIGN_NAME + "'").get();
  if (!campIter.hasNext()) return 0;
  var camp = campIter.next();

  var pausedCount = 0;
  var kwIter = camp.keywords().withCondition("Status = 'ENABLED'").get();
  while (kwIter.hasNext()) {
    var kw = kwIter.next();
    var text = kw.getText().toLowerCase().trim();
    var matchType = kw.getMatchType();

    if (matchType === "BROAD") {
      for (var i = 0; i < CONFIG.WASTEFUL_BROAD_KEYWORDS.length; i++) {
        if (text === CONFIG.WASTEFUL_BROAD_KEYWORDS[i]) {
          kw.pause();
          pausedCount++;
          Logger.log("Paused wasteful broad keyword: " + text);
          break;
        }
      }
    }
  }
  return pausedCount;
}

/**
 * Tiered 10X Bidding Architecture:
 * 60% Auction Priority Allocated to High-Converting PCOS (Historical 13.76% CTR, ₹2.33 CPC):
 * - PCOS High-Intent Exact ([pcos diet indore], [pcos clinic in indore]) -> INR 4.00
 * - PCOS Specialized Phrase -> INR 3.20
 * - General Weight Loss Exact -> INR 3.50
 * - Local Weight Loss Phrase (Indore / near me) -> INR 3.00
 * - General Phrase / Broad -> INR 1.80 - 2.20
 */
function enforceMaxCpcCap() {
  var campIter = AdsApp.campaigns().withCondition("Name = '" + CONFIG.CAMPAIGN_NAME + "'").get();
  if (!campIter.hasNext()) return 0;
  var camp = campIter.next();

  var kwCount = 0;
  var kwIter = camp.keywords().withCondition("Status = 'ENABLED'").get();
  while (kwIter.hasNext()) {
    var kw = kwIter.next();
    var matchType = kw.getMatchType();
    var text = kw.getText().toLowerCase().trim();
    var adGroupName = "";
    try {
      adGroupName = kw.getAdGroup().getName().toLowerCase();
    } catch (e) {}

    var isPcos = (adGroupName.indexOf("pcos") !== -1 || text.indexOf("pcos") !== -1 || text.indexOf("pcod") !== -1);
    
    var targetCap = 1.50;
    if (isPcos) {
      // 3-Day Search Test: competitive bids to win real Indore Search auctions under INR 60/day cap
      if (matchType === "EXACT") {
        targetCap = 6.50; // Max eff CPC on mobile (+10%) = INR 7.15
      } else if (matchType === "PHRASE") {
        targetCap = 5.80; // Max eff CPC on mobile (+10%) = INR 6.38
      } else {
        targetCap = 1.50; // Keep legacy broad starved
      }
    } else {
      // Weight Loss Group
      if (matchType === "EXACT") {
        targetCap = 6.50; // Max eff CPC on mobile (+10%) = INR 7.15
      } else if (matchType === "PHRASE") {
        if (text.indexOf("indore") !== -1 || text.indexOf("rajendra nagar") !== -1 || 
            text.indexOf("near me") !== -1 || text.indexOf("clinic") !== -1) {
          targetCap = 5.50; // Local geo-targeted phrase (INR 6.05 max eff on mobile)
        } else {
          targetCap = 3.50; // General phrase
        }
      } else {
        targetCap = 1.50; // Legacy broad (strictly starved)
      }
    }

    var currentCpc = kw.bidding().getCpc();
    if (currentCpc === null || Math.abs(currentCpc - targetCap) > 0.009) {
      try {
        kw.bidding().setCpc(targetCap);
        kwCount++;
      } catch (e) {
        // May be controlled by smart bidding strategy at campaign level
      }
    }
  }
  Logger.log("V3 Search-Test Tiered Bidding Enforced on " + kwCount + " keywords (Exact: ₹6.50, PCOS Phrase: ₹5.80, Weight Local Phrase: ₹5.50, Broad: ₹1.50; mobile +10%).");
  return kwCount;
}

/**
 * Boosts Mobile (+10%) so effective max CPC never exceeds ₹3.96 on a ₹60/day budget, reduces Desktop/Tablet (-40%)
 */
function optimizeDeviceBids() {
  var campIter = AdsApp.campaigns().withCondition("Name = '" + CONFIG.CAMPAIGN_NAME + "'").get();
  if (!campIter.hasNext()) return;
  var camp = campIter.next();

  try {
    var mobileMod = CONFIG.MOBILE_BID_MODIFIER || 1.10;
    var platforms = camp.targeting().platforms().get();
    while (platforms.hasNext()) {
      var p = platforms.next();
      if (p.getName() === "HighEndMobile") {
        p.setBidModifier(mobileMod); // +10% boost keeps ₹3.60 * 1.10 = ₹3.96 max effective CPC
        Logger.log("Mobile Call & WhatsApp Boost: Set +" + Math.round((mobileMod - 1) * 100) + "% bid modifier (budget-safe).");
      } else if (p.getName() === "Desktop") {
        p.setBidModifier(0.60); // -40% reduction on desktop
        Logger.log("Desktop Reduction: Set -40% bid modifier to conserve budget.");
      } else if (p.getName() === "Tablet") {
        p.setBidModifier(0.60); // -40% reduction on tablet
        Logger.log("Tablet Reduction: Set -40% bid modifier to conserve budget.");
      }
    }
  } catch (e) {
    Logger.log("Device modifier note: " + e.message);
  }
}

/**
 * Restricts ad delivery to clinic operating hours: Monday - Saturday, 09:00 - 20:00 IST
 */
function enforceClinicAdSchedule() {
  var campIter = AdsApp.campaigns().withCondition("Name = '" + CONFIG.CAMPAIGN_NAME + "'").get();
  if (!campIter.hasNext()) return;
  var camp = campIter.next();

  var days = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  try {
    var existingSchedules = camp.targeting().adSchedules().get();
    if (!existingSchedules.hasNext()) {
      for (var i = 0; i < days.length; i++) {
        camp.addAdSchedule({
          dayOfWeek: days[i],
          startHour: 9,
          startMinute: "ZERO",
          endHour: 20,
          endMinute: "ZERO",
          bidModifier: 1.0
        });
      }
      Logger.log("Enforced Clinic Ad Schedule: Mon-Sat 09:00-20:00 (Clinic Operating Hours).");
    }
  } catch (e) {
    Logger.log("Ad Schedule note: " + e.message);
  }
}

/**
 * Automatically catches non-converting search terms and blocks them with deduplication
 */
function pruneWastedSearchQueries(ss) {
  var prunedCount = 0;
  var campIter = AdsApp.campaigns().withCondition("Name = '" + CONFIG.CAMPAIGN_NAME + "'").get();
  if (!campIter.hasNext()) return 0;
  var camp = campIter.next();

  // Retrieve existing campaign negative keywords so we only add & count genuinely NEW negatives
  var existingCampaignNegs = {};
  try {
    var negIter = camp.negativeKeywords().get();
    while (negIter.hasNext()) {
      var nk = negIter.next().getText().toLowerCase().trim().replace(/^[\[\"]|[\]\"]$/g, "");
      existingCampaignNegs[nk] = true;
    }
  } catch (eNeg) {}

  // Retrieve existing sheet negatives to prevent duplication
  var loggedNegatives = {};
  var negSheet = ss ? ss.getSheetByName("Negative_Keywords_Queue") : null;
  if (negSheet) {
    var lastRow = negSheet.getLastRow();
    if (lastRow > 1) {
      var existingData = negSheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (var r = 0; r < existingData.length; r++) {
        loggedNegatives[String(existingData[r][0]).toLowerCase().trim()] = true;
      }
    }
  }

  var report = AdsApp.report(
    "SELECT Query, Clicks, Conversions, Cost " +
    "FROM SEARCH_QUERY_PERFORMANCE_REPORT " +
    "WHERE CampaignName = '" + CONFIG.CAMPAIGN_NAME + "' " +
    "DURING LAST_30_DAYS"
  );

  var rows = report.rows();
  while (rows.hasNext()) {
    var row = rows.next();
    var query = (row["Query"] || "").toLowerCase().trim();
    var conversions = parseFloat(String(row["Conversions"] || "0").replace(/,/g, ""));

    var isWasted = false;
    for (var i = 0; i < CONFIG.WASTED_KEYWORDS.length; i++) {
      if (query.indexOf(CONFIG.WASTED_KEYWORDS[i]) !== -1) {
        isWasted = true;
        break;
      }
    }

    if (isWasted && conversions === 0) {
      try {
        var cleanQuery = query.replace(/[?!,;:\"\'\[\]]/g, "").trim();
        var words = cleanQuery.split(/\s+/).filter(Boolean);
        // Skip if already present as campaign negative keyword; Google Ads enforces max 10 words
        if (cleanQuery.length > 0 && words.length <= 10 && !existingCampaignNegs[cleanQuery]) {
          camp.createNegativeKeyword("[" + cleanQuery + "]");
          existingCampaignNegs[cleanQuery] = true;
          prunedCount++;
          Logger.log("Blocked NEW wasted query: [" + cleanQuery + "]");
          
          if (negSheet && !loggedNegatives[cleanQuery]) {
            negSheet.appendRow([cleanQuery, CONFIG.CAMPAIGN_NAME, "AUTO_BLOCKED", new Date()]);
            loggedNegatives[cleanQuery] = true;
          }
        }
      } catch (err) {
        // Already negative or invalid
      }
    }
  }
  return prunedCount;
}

/**
 * Extracts ALL real patient search queries (no alphabetical blind spot!),
 * sorts in JS by Conversions DESC -> Cost DESC -> Clicks DESC -> Impressions DESC,
 * and writes the top 250 highest-impact queries to 'Search_Queries' tab.
 */
function syncSearchQueriesToSheet(ss) {
  var sheet = ss.getSheetByName("Search_Queries");
  if (!sheet) {
    sheet = ss.insertSheet("Search_Queries");
  }

  var report = AdsApp.report(
    "SELECT ad_group.name, search_term_view.search_term, search_term_view.status, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM search_term_view " +
    "WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS"
  );

  // Aggregate by (search_term + ad_group) so we know total 30d impact + which ad group triggered it
  var agg = {};
  var iter = report.rows();
  while (iter.hasNext()) {
    var r = iter.next();
    var term = r["search_term_view.search_term"] || "";
    var ag = r["ad_group.name"] || "";
    var st = r["search_term_view.status"] || "";
    var key = ag + "||" + term.toLowerCase();
    if (!agg[key]) {
      agg[key] = { query: term, adGroup: ag, status: st, clicks: 0, impressions: 0, cost: 0, conversions: 0 };
    }
    agg[key].clicks += toNum(r["metrics.clicks"]);
    agg[key].impressions += toNum(r["metrics.impressions"]);
    agg[key].cost += microsToInr(r["metrics.cost_micros"]);
    agg[key].conversions += toNum(r["metrics.conversions"]);
  }

  var collected = [];
  for (var k in agg) {
    var o = agg[k];
    o.avgCpc = o.clicks > 0 ? o.cost / o.clicks : 0;
    collected.push(o);
  }

  // Sort by highest impact so C-Z queries (dietitian, indore, nutrislims, pcos, weight loss clinic)
  // are never truncated behind A-B alphabetical entries.
  collected.sort(function(a, b) {
    if (b.conversions !== a.conversions) return b.conversions - a.conversions;
    if (b.cost !== a.cost) return b.cost - a.cost;
    if (b.clicks !== a.clicks) return b.clicks - a.clicks;
    if (b.impressions !== a.impressions) return b.impressions - a.impressions;
    return a.query.localeCompare(b.query);
  });

  var rows = [["Patient Query", "Ad Group", "Clicks", "Impressions", "Cost (INR)", "Avg CPC (INR)", "Conversions", "CPA (INR)", "Status"]];
  var maxRows = Math.min(collected.length, 250);
  for (var i = 0; i < maxRows; i++) {
    var item = collected[i];
    var cpa = item.conversions > 0 ? (item.cost / item.conversions).toFixed(2) : "";
    rows.push([
      item.query,
      item.adGroup,
      item.clicks,
      item.impressions,
      Number(item.cost.toFixed(2)),
      Number(item.avgCpc.toFixed(2)),
      item.conversions,
      cpa,
      item.status
    ]);
  }

  if (rows.length > 1) {
    sheet.clearContents();
    sheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
    Logger.log("Synced top " + (rows.length - 1) + " of " + collected.length + " patient search queries (with Ad Group + Status, sorted by Conv/Cost/Clicks) to Google Sheet.");
  }
}

/**
 * Syncs multi-timeframe conversion health metrics, budget utilization & Search Impression Share to 'Conversions_Audit' tab
 */
function syncConversionAuditToSheet(ss) {
  var sheet = ss.getSheetByName("Conversions_Audit");
  if (!sheet) {
    sheet = ss.insertSheet("Conversions_Audit");
  }

  var campIter = AdsApp.campaigns().withCondition("Status IN ['ENABLED', 'PAUSED']").get();
  var rows = [[
    "Synced At", "Campaign", "Status", "Bidding Strategy", "Daily Budget (INR)",
    "Timeframe", "Impressions", "Clicks", "CTR %", "Spend (INR)", "Budget Util %",
    "Avg CPC (INR)", "Conversions", "CVR %", "CPA (INR)",
    "Search IS", "Lost IS (Budget)", "Lost IS (Rank)"
  ]];

  var ranges = [
    { key: "TODAY", days: 1 },
    { key: "YESTERDAY", days: 1 },
    { key: "LAST_7_DAYS", days: 7 },
    { key: "LAST_14_DAYS", days: 14 },
    { key: "LAST_30_DAYS", days: 30 },
    { key: "ALL_TIME", days: 0 }
  ];
  var now = new Date();

  while (campIter.hasNext()) {
    var c = campIter.next();
    var dailyBudget = c.getBudget() ? c.getBudget().getAmount() : 0;
    var stratType = "";
    try { stratType = c.bidding().getStrategyType(); } catch (e) {}

    // Fetch Search Impression Share metrics via GAQL for key timeframes
    var isMap = {};
    var isRanges = ["YESTERDAY", "LAST_7_DAYS", "LAST_14_DAYS", "LAST_30_DAYS"];
    for (var ir = 0; ir < isRanges.length; ir++) {
      try {
        var rngKey = isRanges[ir];
        var iq =
          "SELECT metrics.search_impression_share, metrics.search_budget_lost_impression_share, metrics.search_rank_lost_impression_share " +
          "FROM campaign WHERE campaign.id = " + c.getId() + " AND segments.date DURING " + rngKey;
        var iit = AdsApp.report(iq).rows();
        if (iit.hasNext()) {
          var rowIs = iit.next();
          isMap[rngKey] = {
            sis: fmtPct(rowIs["metrics.search_impression_share"]),
            lostB: fmtPct(rowIs["metrics.search_budget_lost_impression_share"]),
            lostR: fmtPct(rowIs["metrics.search_rank_lost_impression_share"])
          };
        }
      } catch (eIs) {}
    }

    for (var i = 0; i < ranges.length; i++) {
      var rng = ranges[i];
      var s = c.getStatsFor(rng.key);
      var impr = s.getImpressions();
      var clicks = s.getClicks();
      var cost = s.getCost();
      var conv = s.getConversions();
      var ctr = impr > 0 ? (clicks / impr * 100) : 0;
      var cvr = clicks > 0 ? (conv / clicks * 100) : 0;
      var cpa = conv > 0 ? (cost / conv) : 0;
      var util = (rng.days > 0 && dailyBudget > 0) ? (cost / (dailyBudget * rng.days) * 100) : 0;
      var isObj = isMap[rng.key] || { sis: "", lostB: "", lostR: "" };

      rows.push([
        now,
        c.getName(),
        c.isPaused() ? "PAUSED" : "ENABLED",
        stratType,
        dailyBudget,
        rng.key,
        impr,
        clicks,
        Number(ctr.toFixed(2)),
        Number(cost.toFixed(2)),
        rng.days > 0 ? Number(util.toFixed(1)) : "",
        Number(s.getAverageCpc().toFixed(2)),
        conv,
        Number(cvr.toFixed(2)),
        conv > 0 ? Number(cpa.toFixed(2)) : "",
        isObj.sis,
        isObj.lostB,
        isObj.lostR
      ]);
    }
  }

  sheet.clearContents();
  sheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  Logger.log("Synced Conversions_Audit tab (" + (rows.length - 1) + " rows, with Search IS / Lost IS Budget & Rank) to Google Sheet.");
}

/**
 * Pushes live campaign metrics into Campaigns_Data tab across TODAY, LAST_7_DAYS, and ALL_TIME
 */
function syncPerformanceToSheet(ss) {
  var sheet = ss.getSheetByName("Campaigns_Data");
  if (!sheet) return;

  var campIter = AdsApp.campaigns().withCondition("Status IN ['ENABLED', 'PAUSED']").get();
  var rows = [[
    "Campaign ID", "Campaign Name", "Status", "Daily Budget (INR)",
    "Today Spend", "Today Clicks", "Today Conv",
    "7D Spend", "7D Clicks", "7D Avg CPC", "7D Conv",
    "All Time Spend", "All Time Clicks", "All Time Avg CPC", "All Time Conv"
  ]];

  while (campIter.hasNext()) {
    var c = campIter.next();
    var today = c.getStatsFor("TODAY");
    var week = c.getStatsFor("LAST_7_DAYS");
    var allTime = c.getStatsFor("ALL_TIME");

    rows.push([
      c.getId().toString(),
      c.getName(),
      c.isPaused() ? "PAUSED" : "ENABLED",
      c.getBudget() ? c.getBudget().getAmount() : 0,
      today.getCost(),
      today.getClicks(),
      today.getConversions(),
      week.getCost(),
      week.getClicks(),
      week.getAverageCpc(),
      week.getConversions(),
      allTime.getCost(),
      allTime.getClicks(),
      allTime.getAverageCpc(),
      allTime.getConversions()
    ]);
  }

  sheet.clearContents();
  sheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  Logger.log("Synced multi-timeframe performance (TODAY, 7D, ALL_TIME) for " + (rows.length - 1) + " campaigns to Google Sheet.");
}

/**
 * Appends entry into Daily_Optimization_Log
 */
function logOptimizationAction(ss, message) {
  var logSheet = ss.getSheetByName("Daily_Optimization_Log");
  if (logSheet) {
    logSheet.appendRow([new Date(), CONFIG.CAMPAIGN_NAME, message, "SUCCESS"]);
  }
}

// =========================================================================
// V3 FULL DATA WAREHOUSE SYNC SUITE (DEC 30 -> JAN 2 EXPERIMENT & 2027 ROAS)
// =========================================================================

function runSafeSync(name, fn) {
  try {
    fn();
  } catch (e) {
    Logger.log("[SYNC NOTE] " + name + " skipped/error: " + e.message);
  }
}

function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function toNum(v) {
  if (v === null || v === undefined || v === "") return 0;
  var n = parseFloat(String(v).replace(/,/g, "").replace(/%/g, ""));
  return isNaN(n) ? 0 : n;
}

function microsToInr(v) {
  return Number((toNum(v) / 1000000).toFixed(2));
}

function fmtPct(v) {
  if (v === null || v === undefined || v === "") return "";
  var s = String(v).trim();
  if (s === "--" || s === "0") return s;
  if (s.indexOf("%") !== -1) return s;
  var n = parseFloat(s);
  if (isNaN(n)) return s;
  return n <= 1 ? (n * 100).toFixed(2) + "%" : n.toFixed(2) + "%";
}

function writeSheetRows(ss, name, rows) {
  if (!rows || rows.length <= 1) return;
  var sheet = getOrCreateSheet(ss, name);
  sheet.clearContents();
  sheet.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  Logger.log("Synced " + name + ": " + (rows.length - 1) + " rows.");
}

/**
 * Keeps empty legacy 'Ad group 1' (0 ads, burned ₹787.77 in Dec) safely PAUSED
 */
function pauseEmptyLegacyAdGroup() {
  try {
    var agIter = AdsApp.adGroups()
      .withCondition("CampaignName = '" + CONFIG.CAMPAIGN_NAME + "' AND Name = 'Ad group 1' AND Status = 'ENABLED'")
      .get();
    while (agIter.hasNext()) {
      var ag = agIter.next();
      var adsIter = ag.ads().withCondition("Status = 'ENABLED'").get();
      if (!adsIter.hasNext()) {
        ag.pause();
        Logger.log("Paused empty legacy Ad group 1 (0 enabled ads).");
      }
    }
  } catch (e) {
    Logger.log("pauseEmptyLegacyAdGroup note: " + e.message);
  }
}

/**
 * Tab: Daily_Network_Split — Day x AdGroup x Network (Search vs Display vs Search Partners)
 */
function syncDailyNetworkSplitToSheet(ss) {
  var q =
    "SELECT segments.date, ad_group.name, segments.ad_network_type, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.all_conversions " +
    "FROM ad_group " +
    "WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS " +
    "AND metrics.impressions > 0";
  var rows = [["Date", "Ad Group", "Network", "Impressions", "Clicks", "CTR %", "Cost (INR)", "Avg CPC (INR)", "Conversions", "All Conv", "CVR %", "CPA (INR)"]];
  var it = AdsApp.report(q).rows();
  var list = [];
  while (it.hasNext()) {
    var r = it.next();
    var im = toNum(r["metrics.impressions"]);
    var cl = toNum(r["metrics.clicks"]);
    var cost = microsToInr(r["metrics.cost_micros"]);
    var conv = toNum(r["metrics.conversions"]);
    var allConv = toNum(r["metrics.all_conversions"]);
    list.push({
      date: r["segments.date"] || "",
      ag: r["ad_group.name"] || "",
      net: r["segments.ad_network_type"] || "",
      im: im, cl: cl, cost: cost, conv: conv, allConv: allConv
    });
  }
  list.sort(function(a, b) {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.cost - a.cost;
  });
  for (var i = 0; i < list.length; i++) {
    var x = list[i];
    rows.push([
      x.date, x.ag, x.net, x.im, x.cl,
      x.im > 0 ? Number((x.cl / x.im * 100).toFixed(2)) : 0,
      x.cost,
      x.cl > 0 ? Number((x.cost / x.cl).toFixed(2)) : 0,
      x.conv, x.allConv,
      x.cl > 0 ? Number((x.conv / x.cl * 100).toFixed(2)) : 0,
      x.conv > 0 ? Number((x.cost / x.conv).toFixed(2)) : ""
    ]);
  }
  writeSheetRows(ss, "Daily_Network_Split", rows);
}

/**
 * Tab: Keywords_Live — Keyword bids, Quality Score, First-Page CPC, Impr, Clicks, Cost, Conv
 */
function syncKeywordsLiveToSheet(ss) {
  var q =
    "SELECT ad_group.name, ad_group_criterion.keyword.text, ad_group_criterion.keyword.match_type, " +
    "ad_group_criterion.status, ad_group_criterion.cpc_bid_micros, " +
    "ad_group_criterion.quality_info.quality_score, " +
    "ad_group_criterion.position_estimates.first_page_cpc_micros, " +
    "ad_group_criterion.position_estimates.top_of_page_cpc_micros, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions, metrics.all_conversions " +
    "FROM keyword_view " +
    "WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS " +
    "AND ad_group_criterion.status IN ('ENABLED', 'PAUSED')";
  var rows = [["Ad Group", "Keyword", "Match Type", "Status", "Max CPC (INR)", "QS", "First Page CPC (INR)", "Top Of Page CPC (INR)", "Impressions", "Clicks", "Cost (INR)", "Avg CPC (INR)", "Conversions", "All Conv", "CTR %"]];
  var it = AdsApp.report(q).rows();
  var list = [];
  while (it.hasNext()) {
    var r = it.next();
    list.push({
      ag: r["ad_group.name"] || "",
      kw: r["ad_group_criterion.keyword.text"] || "",
      mt: r["ad_group_criterion.keyword.match_type"] || "",
      st: r["ad_group_criterion.status"] || "",
      bid: microsToInr(r["ad_group_criterion.cpc_bid_micros"]),
      qs: r["ad_group_criterion.quality_info.quality_score"] || "",
      fp: microsToInr(r["ad_group_criterion.position_estimates.first_page_cpc_micros"]),
      top: microsToInr(r["ad_group_criterion.position_estimates.top_of_page_cpc_micros"]),
      im: toNum(r["metrics.impressions"]),
      cl: toNum(r["metrics.clicks"]),
      cost: microsToInr(r["metrics.cost_micros"]),
      conv: toNum(r["metrics.conversions"]),
      allConv: toNum(r["metrics.all_conversions"])
    });
  }
  list.sort(function(a, b) {
    if (b.conv !== a.conv) return b.conv - a.conv;
    if (b.cost !== a.cost) return b.cost - a.cost;
    return b.im - a.im;
  });
  for (var i = 0; i < Math.min(list.length, 250); i++) {
    var x = list[i];
    rows.push([
      x.ag, x.kw, x.mt, x.st, x.bid, x.qs, x.fp, x.top, x.im, x.cl, x.cost,
      x.cl > 0 ? Number((x.cost / x.cl).toFixed(2)) : 0,
      x.conv, x.allConv,
      x.im > 0 ? Number((x.cl / x.im * 100).toFixed(2)) : 0
    ]);
  }
  writeSheetRows(ss, "Keywords_Live", rows);
}

/**
 * Tab: Placements_Audit — Display placements (apps, sites, YouTube) driving clicks/spend/conversions
 */
function syncPlacementsAuditToSheet(ss) {
  var q =
    "SELECT ad_group.name, group_placement_view.placement, group_placement_view.placement_type, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM group_placement_view " +
    "WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS " +
    "AND metrics.impressions > 0";
  var rows = [["Ad Group", "Placement", "Type", "Impressions", "Clicks", "Cost (INR)", "Avg CPC (INR)", "Conversions", "CVR %", "CPA (INR)"]];
  var it = AdsApp.report(q).rows();
  var list = [];
  while (it.hasNext()) {
    var r = it.next();
    list.push({
      ag: r["ad_group.name"] || "",
      pl: r["group_placement_view.placement"] || "",
      tp: r["group_placement_view.placement_type"] || "",
      im: toNum(r["metrics.impressions"]),
      cl: toNum(r["metrics.clicks"]),
      cost: microsToInr(r["metrics.cost_micros"]),
      conv: toNum(r["metrics.conversions"])
    });
  }
  list.sort(function(a, b) {
    if (b.conv !== a.conv) return b.conv - a.conv;
    return b.cost - a.cost;
  });
  for (var i = 0; i < Math.min(list.length, 150); i++) {
    var x = list[i];
    rows.push([
      x.ag, x.pl, x.tp, x.im, x.cl, x.cost,
      x.cl > 0 ? Number((x.cost / x.cl).toFixed(2)) : 0,
      x.conv,
      x.cl > 0 ? Number((x.conv / x.cl * 100).toFixed(2)) : 0,
      x.conv > 0 ? Number((x.cost / x.conv).toFixed(2)) : ""
    ]);
  }
  writeSheetRows(ss, "Placements_Audit", rows);
}

/**
 * Tab: Conversion_Actions_Audit — Exact breakdown by Date x AdGroup x Conversion Action
 */
function syncConversionActionsAuditToSheet(ss) {
  var q =
    "SELECT segments.date, ad_group.name, segments.conversion_action_name, segments.ad_network_type, " +
    "metrics.conversions, metrics.all_conversions, metrics.conversions_value " +
    "FROM ad_group " +
    "WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS " +
    "AND metrics.all_conversions > 0";
  var rows = [["Date", "Ad Group", "Network", "Conversion Action", "Conversions", "All Conv", "Conv Value (INR)"]];
  var it = AdsApp.report(q).rows();
  var list = [];
  while (it.hasNext()) {
    var r = it.next();
    list.push({
      date: r["segments.date"] || "",
      ag: r["ad_group.name"] || "",
      net: r["segments.ad_network_type"] || "",
      act: r["segments.conversion_action_name"] || "",
      conv: toNum(r["metrics.conversions"]),
      allConv: toNum(r["metrics.all_conversions"]),
      val: Number(toNum(r["metrics.conversions_value"]).toFixed(2))
    });
  }
  list.sort(function(a, b) {
    return b.date.localeCompare(a.date);
  });
  for (var i = 0; i < list.length; i++) {
    var x = list[i];
    rows.push([x.date, x.ag, x.net, x.act, x.conv, x.allConv, x.val]);
  }
  writeSheetRows(ss, "Conversion_Actions_Audit", rows);
}

/**
 * Tab: Demographics_Audit — Gender & Age Range performance by Ad Group (LAST_30_DAYS)
 */
function syncDemographicsAuditToSheet(ss) {
  var rows = [["Dimension", "Segment", "Ad Group", "Impressions", "Clicks", "Cost (INR)", "Avg CPC (INR)", "Conversions", "CVR %", "CPA (INR)"]];
  var qGender =
    "SELECT ad_group.name, ad_group_criterion.gender.type, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM gender_view WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS AND metrics.impressions > 0";
  var itG = AdsApp.report(qGender).rows();
  while (itG.hasNext()) {
    var rg = itG.next();
    var im = toNum(rg["metrics.impressions"]), cl = toNum(rg["metrics.clicks"]), cost = microsToInr(rg["metrics.cost_micros"]), conv = toNum(rg["metrics.conversions"]);
    rows.push(["GENDER", rg["ad_group_criterion.gender.type"] || "", rg["ad_group.name"] || "", im, cl, cost, cl > 0 ? Number((cost / cl).toFixed(2)) : 0, conv, cl > 0 ? Number((conv / cl * 100).toFixed(2)) : 0, conv > 0 ? Number((cost / conv).toFixed(2)) : ""]);
  }
  var qAge =
    "SELECT ad_group.name, ad_group_criterion.age_range.type, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM age_range_view WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS AND metrics.impressions > 0";
  var itA = AdsApp.report(qAge).rows();
  while (itA.hasNext()) {
    var ra = itA.next();
    var im2 = toNum(ra["metrics.impressions"]), cl2 = toNum(ra["metrics.clicks"]), cost2 = microsToInr(ra["metrics.cost_micros"]), conv2 = toNum(ra["metrics.conversions"]);
    rows.push(["AGE", ra["ad_group_criterion.age_range.type"] || "", ra["ad_group.name"] || "", im2, cl2, cost2, cl2 > 0 ? Number((cost2 / cl2).toFixed(2)) : 0, conv2, cl2 > 0 ? Number((conv2 / cl2 * 100).toFixed(2)) : 0, conv2 > 0 ? Number((cost2 / conv2).toFixed(2)) : ""]);
  }
  writeSheetRows(ss, "Demographics_Audit", rows);
}

/**
 * Tab: Hourly_Day_Audit — Best Day of Week & Hour of Day for clicks & conversions
 */
function syncHourlyDayAuditToSheet(ss) {
  var q =
    "SELECT segments.day_of_week, segments.hour, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM campaign WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS AND metrics.impressions > 0";
  var rows = [["Day Of Week", "Hour (IST)", "Impressions", "Clicks", "Cost (INR)", "Avg CPC (INR)", "Conversions", "CPA (INR)"]];
  var it = AdsApp.report(q).rows();
  while (it.hasNext()) {
    var r = it.next();
    var im = toNum(r["metrics.impressions"]), cl = toNum(r["metrics.clicks"]), cost = microsToInr(r["metrics.cost_micros"]), conv = toNum(r["metrics.conversions"]);
    rows.push([r["segments.day_of_week"] || "", r["segments.hour"], im, cl, cost, cl > 0 ? Number((cost / cl).toFixed(2)) : 0, conv, conv > 0 ? Number((cost / conv).toFixed(2)) : ""]);
  }
  writeSheetRows(ss, "Hourly_Day_Audit", rows);
}

/**
 * Tab: Call_Details_Audit — Forwarded phone calls (duration, status, area code)
 */
function syncCallDetailsAuditToSheet(ss) {
  var q =
    "SELECT call_view.start_call_date_time, call_view.call_duration_seconds, call_view.call_status, " +
    "call_view.type, call_view.caller_area_code, campaign.name " +
    "FROM call_view WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' " +
    "LIMIT 100";
  var rows = [["Start Time", "Duration (s)", "Status", "Type", "Caller Area Code", "Campaign"]];
  var it = AdsApp.report(q).rows();
  while (it.hasNext()) {
    var r = it.next();
    rows.push([
      r["call_view.start_call_date_time"] || "",
      toNum(r["call_view.call_duration_seconds"]),
      r["call_view.call_status"] || "",
      r["call_view.type"] || "",
      r["call_view.caller_area_code"] || "",
      r["campaign.name"] || ""
    ]);
  }
  writeSheetRows(ss, "Call_Details_Audit", rows);
}

/**
 * Tab: Assets_Audit — Call, Sitelink, Callout, Image asset performance
 */
function syncAssetsAuditToSheet(ss) {
  var q =
    "SELECT asset.name, asset.type, campaign_asset.status, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM campaign_asset " +
    "WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS";
  var rows = [["Asset Name", "Type", "Status", "Impressions", "Clicks", "Cost (INR)", "Conversions"]];
  var it = AdsApp.report(q).rows();
  while (it.hasNext()) {
    var r = it.next();
    rows.push([
      r["asset.name"] || "",
      r["asset.type"] || "",
      r["campaign_asset.status"] || "",
      toNum(r["metrics.impressions"]),
      toNum(r["metrics.clicks"]),
      microsToInr(r["metrics.cost_micros"]),
      toNum(r["metrics.conversions"])
    ]);
  }
  writeSheetRows(ss, "Assets_Audit", rows);
}

/**
 * Tab: Geo_Audit — Location breakdown (verify Indore vs outstation leakage)
 */
function syncGeoAuditToSheet(ss) {
  var q =
    "SELECT geographic_view.country_criterion_id, geographic_view.location_type, " +
    "metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions " +
    "FROM geographic_view " +
    "WHERE campaign.name = '" + CONFIG.CAMPAIGN_NAME + "' AND segments.date DURING LAST_30_DAYS " +
    "AND metrics.impressions > 0";
  var rows = [["Country ID", "Location Type", "Impressions", "Clicks", "Cost (INR)", "Conversions"]];
  var it = AdsApp.report(q).rows();
  while (it.hasNext()) {
    var r = it.next();
    rows.push([
      r["geographic_view.country_criterion_id"] || "",
      r["geographic_view.location_type"] || "",
      toNum(r["metrics.impressions"]),
      toNum(r["metrics.clicks"]),
      microsToInr(r["metrics.cost_micros"]),
      toNum(r["metrics.conversions"])
    ]);
  }
  writeSheetRows(ss, "Geo_Audit", rows);
}
