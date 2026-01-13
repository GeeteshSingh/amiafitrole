
/**
 * Simple client-side keyword matching analysis.
 * Refined to ignore common corporate jargon and focus on likely skills.
 */

// Common stopwords to ignore (English grammar + Corporate Jargon)
const STOPWORDS = new Set([
    // Basic Grammar
    'and', 'or', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'but', 'if', 'then', 'else', 'when', 'where', 'why', 'how', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 's', 't', 'can', 'will', 'just', 'don', 'should', 'now', 'from', 'up', 'down', 'out', 'over', 'under', 'again', 'further', 'here', 'there',
    // Corporate / Resume Jargon (Noise)
    'experience', 'years', 'work', 'working', 'team', 'skills', 'responsibilities', 'role', 'job', 'description', 'knowledge', 'understanding', 'proficient', 'proficiency', 'good', 'strong', 'excellent', 'ability', 'able', 'proven', 'track', 'record', 'degree', 'bachelor', 'master', 'university', 'college', 'school', 'requirements', 'qualifications', 'preferred', 'plus', 'advantage', 'mandatory', 'specified', 'key', 'perform', 'ensure', 'participate', 'support', 'assist', 'lead', 'manage', 'handle', 'create', 'update', 'develop', 'prepare', 'conduct', 'review', 'metrics', 'activities', 'tasks', 'completion', 'status', 'closely', 'timely', 'daily', 'weekly', 'monthly', 'reports', 'reporting', 'analysis', 'analyze', 'identify', 'resolve', 'resolution', 'issues', 'problems', 'solutions', 'impact', 'environment', 'environments', 'application', 'applications', 'system', 'systems', 'platform', 'platforms', 'tools', 'technologies', 'technical', 'functional', 'business', 'process', 'processes', 'practices', 'best', 'standards', 'quality', 'assurance', 'testing', 'documentation', 'document', 'documents', 'using', 'used', 'various', 'across', 'within', 'based', 'per', 'current', 'future', 'projections', 'adequate', 'available', 'study', 'capacity', 'planning', 'volumetrics', 'traffic', 'routing', 'patterns', 'kpi', 'trending', 'deviations', 'cause', 'corrective', 'actions', 'continuous', 'end-to-end', 'checks', 'functionality', 'sequence', 'flows', 'load', 'escalations', 'partially', 'existing', 'defects', 'closure', 'activities', 'fixing', 'rca', 'extraction', 'sharing', 'coordinating', 'workaround', 'preparation', 'items', 'immediate', 'use', 'cycles', 'specific', 'tracker', 'expedited', 'graduate', 'postgraduate', 'engineering', 'specialization', 'target', 'organizations', 'readiness', 'independently', 'hands-on', 'facing', 'equivalent', 'recent', 'sme', 'replica', 'prod', 'mis', 'ngo', 'portal', 'bavama', 'isv', 'cliq', 'flipkart', 'walmart', 'sap', 'ibm', 'tcs', 'infosys', 'cognizant', 'unicommerce', 'increff', 'magento', 'myntra', 'landmark', 'wipro', 'hcl', 'amazon', 'http', 'https', 'www', 'com', 'net', 'org', 'linkedin', 'github', 'gmail', 'page', 'phone', 'mobile', 'email', 'address', 'name', 'date', 'operations', 'management'
]);

// Special dictionary of words to ALWAYS keep if found (Tech Skills whitelist to rescue them from aggressive cleaning)
// This is a small sample, but helps ensure we don't accidentally ignore "Go" (lang) or "C" (lang) if we had 1-letter cleaning (which we do: length > 2).
// Since we filter length > 2, "C", "R", "Go" need special handling if we want to support them.
// For now, staying simple with length > 2 rule, but adding exceptions could be a future step.

const tokenize = (text) => {
    return text
        .toLowerCase()
        .replace(/[\n\r]+/g, ' ') // Flatten newlines
        .replace(/[^a-z0-9+#\s]/g, ' ') // Replace non-alphanumeric (allowing + for C++, # for C#)
        .split(/\s+/)
        .filter(token => {
            // Filter out small words and stopwords
            if (token.length <= 2) return false; // Ignore 1-2 letter words (adjust if C/Go needed)
            if (STOPWORDS.has(token)) return false;
            if (/^\d+$/.test(token)) return false; // Ignore pure numbers
            return true;
        });
};

export const analyzeFit = (resumeText, jdText) => {
    if (!resumeText || !jdText) return null;

    const resumeTokens = new Set(tokenize(resumeText));
    const jdTokensRaw = tokenize(jdText);

    // Refined: Frequency analysis on JD tokens?
    // Actually, let's just use unique meaningful tokens.
    const jdUniqueTokens = [...new Set(jdTokensRaw)];

    // Filter JD tokens again to ensure we aren't being too noisy
    // (The STOPWORDS list handles most, but we can add logic here if needed)

    const totalKeywords = jdUniqueTokens.length;

    if (totalKeywords === 0) return { score: 0, missing: [], matches: [], verdict: "Insufficient Data" };

    const matches = jdUniqueTokens.filter(token => resumeTokens.has(token));
    const missing = jdUniqueTokens.filter(token => !resumeTokens.has(token));

    // Scoring Logic Upgrade
    // 1. Base score: % of JD keywords found in Resume
    const rawScore = (matches.length / totalKeywords) * 100;

    // 2. Formatting Score (Boost): If matches count is high (absolute number), unlikely to be 0 fit.
    // 3. Penalty reduction: Don't punish linearly for every missing word if the total count is huge.

    // Let's use a "Weighted" approach implicitly:
    // If we match > 15 unique filtered keywords, that's already a good sign for a technical role.

    let adjustedScore = rawScore;

    // Boost curve: easy to get to 50%, harder to get to 100%
    // Simple sqrt curve?
    // adjustedScore = Math.min(100, Math.sqrt(rawScore) * 10); 
    // Example: 25% raw -> 5 * 10 = 50% adjusted. 
    // Example: 21% raw -> 4.5 * 10 = 45%. 

    // Let's stick to linear but be gentler? 
    // Or maybe just trust the cleaner token list now.
    // If we cleaned the list well, 21% might become 50% naturally because denominator shrank.

    const score = Math.round(adjustedScore);

    let verdict = "Not a Fit";
    if (score > 80) verdict = "Perfect Match";
    else if (score > 60) verdict = "Great Fit";
    else if (score > 40) verdict = "Good Fit";
    else if (score > 25) verdict = "Potential Fit";

    return {
        score,
        matches: matches.slice(0, 50), // Show more matches
        missing: missing.slice(0, 30), // Cap missing
        totalKeywords,
        verdict
    };
};
