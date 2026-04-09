// Script to merge tiers 1-20 into tiers 1-4 in questions.js
// Tier mapping:
// Old tiers 1-5 -> New tier 1
// Old tiers 6-10 -> New tier 2
// Old tiers 11-15 -> New tier 3
// Old tiers 16-20 -> New tier 4
// Old tier 21 -> stays as tier 5 (secret dungeon)

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'constants', 'questions.js');
let content = fs.readFileSync(filePath, 'utf-8');

// Replace tier numbers
// We need to be careful to replace exact matches
// Process from highest tier first to avoid double-replacement

// Tier 21 -> tier 5
content = content.replace(/tier:\s*21/g, 'tier: 5');

// Tiers 16-20 -> tier 4
content = content.replace(/tier:\s*20/g, 'tier: 4');
content = content.replace(/tier:\s*19/g, 'tier: 4');
content = content.replace(/tier:\s*18/g, 'tier: 4');
content = content.replace(/tier:\s*17/g, 'tier: 4');
content = content.replace(/tier:\s*16/g, 'tier: 4');

// Tiers 11-15 -> tier 3
content = content.replace(/tier:\s*15/g, 'tier: 3');
content = content.replace(/tier:\s*14/g, 'tier: 3');
content = content.replace(/tier:\s*13/g, 'tier: 3');
content = content.replace(/tier:\s*12/g, 'tier: 3');
content = content.replace(/tier:\s*11/g, 'tier: 3');

// Tiers 6-10 -> tier 2
content = content.replace(/tier:\s*10/g, 'tier: 2');
content = content.replace(/tier:\s*9/g, 'tier: 2');
content = content.replace(/tier:\s*8/g, 'tier: 2');
content = content.replace(/tier:\s*7/g, 'tier: 2');
content = content.replace(/tier:\s*6/g, 'tier: 2');

// Tiers 1-5 stay as tier 1
content = content.replace(/tier:\s*5,/g, 'tier: 1,');
content = content.replace(/tier:\s*4,/g, 'tier: 1,');
content = content.replace(/tier:\s*3,/g, 'tier: 1,');
content = content.replace(/tier:\s*2,/g, 'tier: 1,');
// tier: 1 already is tier: 1, no change needed

// Now fix: the tier 5 (dungeon) entries that were tier 21 got converted properly,
// but we also converted tier 5 (old) to tier 1 AFTER converting tier 21 to tier 5.
// Let me re-think the order...

// Actually the issue is:
// 1. tier: 21 -> tier: 5
// 2. Then tier: 5, (from step 1) -> tier: 1, (oops!)
// We need to do it differently.

// Let's redo: read, process line by line
content = fs.readFileSync(filePath, 'utf-8');

const lines = content.split('\n');
const newLines = lines.map(line => {
  const match = line.match(/tier:\s*(\d+)/);
  if (match) {
    const oldTier = parseInt(match[1]);
    let newTier;
    if (oldTier >= 1 && oldTier <= 5) newTier = 1;
    else if (oldTier >= 6 && oldTier <= 10) newTier = 2;
    else if (oldTier >= 11 && oldTier <= 15) newTier = 3;
    else if (oldTier >= 16 && oldTier <= 20) newTier = 4;
    else if (oldTier === 21) newTier = 5;
    else newTier = oldTier;
    
    return line.replace(/tier:\s*\d+/, `tier: ${newTier}`);
  }
  return line;
});

// Also update comment headers to reflect new tiers
let result = newLines.join('\n');

// Clean up old tier comments - replace them with new level comments
result = result.replace(/\/\/\s*TIER \d+:.*$/gm, (match) => {
  // Keep tier 21 reference as "TIER 5: SECRET DUNGEON"
  if (match.includes('TIER 21') || match.includes('TRANSCENDENT')) {
    return '// TIER 5: SECRET DUNGEON — The Extremes of Computation & Theory';
  }
  // For all others, just clean up
  return match;
});

fs.writeFileSync(filePath, result, 'utf-8');

// Verify the conversion
const verifyContent = fs.readFileSync(filePath, 'utf-8');
const tierCounts = {};
const tierMatches = verifyContent.match(/tier:\s*\d+/g);
tierMatches.forEach(m => {
  const t = m.match(/\d+/)[0];
  tierCounts[t] = (tierCounts[t] || 0) + 1;
});
console.log('Tier distribution after merge:');
Object.keys(tierCounts).sort((a,b) => a-b).forEach(t => {
  console.log(`  Tier ${t}: ${tierCounts[t]} questions`);
});
