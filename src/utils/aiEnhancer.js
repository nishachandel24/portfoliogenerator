/**
 * Mock AI Enhancement Functions
 * These functions simulate AI-powered text enhancement for portfolio content
 * In a real application, these would call an actual AI API
 */

// List of professional words and phrases to improve writing
const professionalPhrases = {
  'i am': 'I am a',
  'i have': 'With expertise in',
  'i can': 'I am capable of',
  'i do': 'I specialize in',
  'good at': 'proficient in',
  'know': 'am well-versed in',
  'made': 'engineered',
  'did': 'implemented',
  'built': 'architected',
  'created': 'developed',
  'worked on': 'contributed to',
  'helped': 'facilitated',
  'fixed': 'resolved',
  'changed': 'optimized',
  'improved': 'enhanced',
  'learned': 'mastered',
  'used': 'leveraged',
  'tried': 'explored',
};

// Professional description starters
const bioStarters = [
  'Passionate developer with expertise in ',
  'Full-stack engineer dedicated to building ',
  'Creative technologist focused on ',
  'Innovative developer with a track record of ',
  'Forward-thinking engineer specializing in ',
];

// Improvement suggestions for project descriptions
const projectEnhancements = {
  'made a website': 'Developed a comprehensive web application',
  'made an app': 'Built a feature-rich application',
  'did a project': 'Implemented a production-grade solution',
  'school project': 'Academic project showcasing technical proficiency',
  'for fun': 'Personal project demonstrating innovative thinking',
  'to learn': 'Educational initiative to master new technologies',
};

/**
 * Enhance bio text with professional language
 * @param {string} bio - The original bio text
 * @returns {string} Enhanced bio text
 */
export function enhanceBio(bio) {
  if (!bio || bio.trim().length === 0) return bio;

  let enhanced = bio.trim();

  // Apply professional phrase replacements (case-insensitive)
  Object.entries(professionalPhrases).forEach(([original, replacement]) => {
    const regex = new RegExp(`\\b${original}\\b`, 'gi');
    enhanced = enhanced.replace(regex, replacement);
  });

  // If bio doesn't start with a professional phrase, add one
  if (!enhanced.match(/^(passionate|innovative|creative|forward-thinking|full-?stack)/i)) {
    const starter = bioStarters[Math.floor(Math.random() * bioStarters.length)];
    enhanced = starter + enhanced.charAt(0).toLowerCase() + enhanced.slice(1);
  }

  // Capitalize first letter
  enhanced = enhanced.charAt(0).toUpperCase() + enhanced.slice(1);

  // Ensure it ends with a period
  if (!enhanced.endsWith('.')) {
    enhanced += '.';
  }

  return enhanced;
}

/**
 * Enhance project description with professional language
 * @param {string} description - The original project description
 * @returns {string} Enhanced project description
 */
export function enhanceProjectDescription(description) {
  if (!description || description.trim().length === 0) return description;

  let enhanced = description.trim();

  // Apply project enhancements
  Object.entries(projectEnhancements).forEach(([original, replacement]) => {
    const regex = new RegExp(`\\b${original}\\b`, 'gi');
    enhanced = enhanced.replace(regex, replacement);
  });

  // Apply general professional phrase replacements
  Object.entries(professionalPhrases).forEach(([original, replacement]) => {
    const regex = new RegExp(`\\b${original}\\b`, 'gi');
    enhanced = enhanced.replace(regex, replacement);
  });

  // Capitalize first letter
  enhanced = enhanced.charAt(0).toUpperCase() + enhanced.slice(1);

  // Ensure it ends with a period
  if (!enhanced.endsWith('.')) {
    enhanced += '.';
  }

  return enhanced;
}

/**
 * Generate a professional summary based on skills
 * @param {string[]} skills - Array of skill names
 * @returns {string} Generated summary
 */
export function generateSkillsSummary(skills) {
  if (!skills || skills.length === 0) return '';

  const skillsText = skills.slice(0, 5).join(', ');
  return `Experienced developer proficient in ${skillsText}, with a passion for building scalable and user-friendly applications.`;
}

/**
 * Check text quality and suggest improvements
 * @param {string} text - Text to analyze
 * @returns {object} Suggestions object
 */
export function analyzeTextQuality(text) {
  if (!text) return { score: 0, suggestions: [] };

  const suggestions = [];
  let score = 50; // Base score

  // Check length
  if (text.length < 20) {
    suggestions.push('Add more details to make your content more compelling');
    score -= 20;
  } else if (text.length > 500) {
    suggestions.push('Consider making this more concise');
    score -= 10;
  } else {
    score += 20;
  }

  // Check for passive voice (simple heuristic)
  if (text.match(/\b(was|were|be|been|is|are)\s+\w+ed\b/gi)) {
    suggestions.push('Try using active voice for stronger impact');
    score -= 10;
  }

  // Check for weak words
  const weakWords = ['very', 'really', 'quite', 'just', 'always', 'never'];
  const weakWordCount = weakWords.filter((word) => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    return regex.test(text);
  }).length;

  if (weakWordCount > 0) {
    suggestions.push(`Remove weak qualifiers like "${weakWords.slice(0, 2).join(', ')}" for stronger language`);
    score -= weakWordCount * 5;
  }

  // Check for proper capitalization
  if (!text.charAt(0).match(/[A-Z]/)) {
    suggestions.push('Start with a capital letter');
    score -= 5;
  }

  // Check for proper punctuation
  if (!text.match(/[.!?]$/)) {
    suggestions.push('End with proper punctuation');
    score -= 5;
  }

  score = Math.max(0, Math.min(100, score));

  return { score, suggestions };
}

/**
 * Generate bullet points from a single sentence
 * @param {string} text - Text to convert
 * @returns {string[]} Array of bullet points
 */
export function generateBulletPoints(text) {
  if (!text) return [];

  // Split on common conjunctions and create bullet points
  const points = text
    .split(/[,;] or /i)
    .map((point) => point.trim())
    .filter((point) => point.length > 0)
    .slice(0, 5); // Limit to 5 points

  return points;
}
