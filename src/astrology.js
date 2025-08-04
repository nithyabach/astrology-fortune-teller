const readline = require('readline');

/**
 * Determines star sign based on month and day
 * @param {number} month - Month (1-12)
 * @param {number} day - Day (1-31)
 * @returns {string} Star sign
 */
function determineStarSign(month, day) {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return 'Aries';
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return 'Taurus';
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return 'Gemini';
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return 'Cancer';
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return 'Leo';
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return 'Virgo';
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return 'Libra';
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return 'Scorpio';
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return 'Sagittarius';
  } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return 'Capricorn';
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return 'Aquarius';
  } else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
    return 'Pisces';
  }
  return 'Unknown';
}

/**
 * Validates user input
 * @param {string} name - User's name
 * @param {number} age - User's age
 * @param {string} birthDate - Birth date in YYYY-MM-DD format
 * @param {string} birthTime - Birth time in HH:MM format
 * @returns {boolean} Whether input is valid
 */
function validateInput(name, age, birthDate, birthTime) {
  // Validate name
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return false;
  }

  // Validate age
  if (typeof age !== 'number' || age < 0 || age > 120) {
    return false;
  }

  // Validate birth date format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(birthDate)) {
    return false;
  }

  // Validate birth time format
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(birthTime)) {
    return false;
  }

  return true;
}

/**
 * Formats birth time from 24-hour to 12-hour format
 * @param {string} time - Time in HH:MM format
 * @returns {string} Formatted time
 */
function formatBirthTime(time) {
  const [hours, minutes] = time.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

/**
 * Returns comprehensive astrology data for all signs
 * @returns {Object} Astrology data
 */
function getAstrologyData() {
  return {
    Aries: {
      element: 'Fire',
      quality: 'Cardinal',
      ruler: 'Mars',
      traits: ['Courageous', 'Energetic', 'Willful', 'Pioneering', 'Independent'],
      fortunes: [
        'You will discover a new passion that will change your life direction.',
        'A bold decision you make this year will lead to great success.',
        'Your natural leadership will be recognized in unexpected ways.',
        'Travel opportunities will bring you closer to your dreams.',
        'Your fiery energy will attract important people into your life.'
      ]
    },
    Taurus: {
      element: 'Earth',
      quality: 'Fixed',
      ruler: 'Venus',
      traits: ['Patient', 'Reliable', 'Devoted', 'Persistent', 'Practical'],
      fortunes: [
        'Your patience will be rewarded with a major breakthrough.',
        'Financial stability you\'ve been building will pay off handsomely.',
        'A long-term relationship will deepen in meaningful ways.',
        'Your practical skills will be highly valued by others.',
        'You will find beauty and comfort in unexpected places.'
      ]
    },
    Gemini: {
      element: 'Air',
      quality: 'Mutable',
      ruler: 'Mercury',
      traits: ['Adaptable', 'Versatile', 'Communicative', 'Witty', 'Intellectual'],
      fortunes: [
        'Your communication skills will open new doors of opportunity.',
        'A chance meeting will lead to an exciting new friendship.',
        'Your curiosity will lead you to discover hidden talents.',
        'Learning something new will change your perspective on life.',
        'Your versatility will help you navigate unexpected changes.'
      ]
    },
    Cancer: {
      element: 'Water',
      quality: 'Cardinal',
      ruler: 'Moon',
      traits: ['Nurturing', 'Protective', 'Sympathetic', 'Moody', 'Tenacious'],
      fortunes: [
        'Your intuition will guide you to make the right decisions.',
        'Family matters will bring you great joy and satisfaction.',
        'Your caring nature will be deeply appreciated by others.',
        'A home-related change will bring positive energy.',
        'Your emotional intelligence will help you succeed in relationships.'
      ]
    },
    Leo: {
      element: 'Fire',
      quality: 'Fixed',
      ruler: 'Sun',
      traits: ['Creative', 'Passionate', 'Warm-hearted', 'Cheerful', 'Generous'],
      fortunes: [
        'Your creativity will be recognized and celebrated.',
        'A spotlight moment will showcase your natural talents.',
        'Your generosity will be returned to you in unexpected ways.',
        'Leadership opportunities will come your way naturally.',
        'Your warm personality will attract loyal friends and admirers.'
      ]
    },
    Virgo: {
      element: 'Earth',
      quality: 'Mutable',
      ruler: 'Mercury',
      traits: ['Analytical', 'Kind', 'Hardworking', 'Practical', 'Modest'],
      fortunes: [
        'Your attention to detail will lead to professional success.',
        'A health-related improvement will boost your confidence.',
        'Your helpful nature will be rewarded with gratitude.',
        'Organizational skills will help you achieve your goals.',
        'Your practical wisdom will be sought after by others.'
      ]
    },
    Libra: {
      element: 'Air',
      quality: 'Cardinal',
      ruler: 'Venus',
      traits: ['Diplomatic', 'Gracious', 'Fair-minded', 'Social', 'Peaceful'],
      fortunes: [
        'Your diplomatic skills will resolve a long-standing conflict.',
        'A balanced approach to life will bring you inner peace.',
        'Your sense of justice will be recognized and respected.',
        'Social connections will lead to exciting opportunities.',
        'Your natural charm will open doors in unexpected places.'
      ]
    },
    Scorpio: {
      element: 'Water',
      quality: 'Fixed',
      ruler: 'Pluto',
      traits: ['Passionate', 'Stubborn', 'Resourceful', 'Brave', 'True'],
      fortunes: [
        'Your deep intuition will help you uncover hidden truths.',
        'A transformation in your life will lead to personal growth.',
        'Your determination will help you overcome any obstacle.',
        'Your magnetic personality will attract powerful allies.',
        'A secret you\'ve been keeping will be revealed for the better.'
      ]
    },
    Sagittarius: {
      element: 'Fire',
      quality: 'Mutable',
      ruler: 'Jupiter',
      traits: ['Optimistic', 'Adventurous', 'Independent', 'Honest', 'Philosophical'],
      fortunes: [
        'Your optimism will attract positive energy and opportunities.',
        'An adventure will lead you to discover your true purpose.',
        'Your honesty will earn you deep respect from others.',
        'A philosophical insight will change your life perspective.',
        'Your independent spirit will lead you to exciting new horizons.'
      ]
    },
    Capricorn: {
      element: 'Earth',
      quality: 'Cardinal',
      ruler: 'Saturn',
      traits: ['Responsible', 'Disciplined', 'Self-controlled', 'Ambitious', 'Patient'],
      fortunes: [
        'Your hard work will finally pay off with major recognition.',
        'A disciplined approach will help you achieve your biggest goal.',
        'Your patience will be rewarded with long-term success.',
        'Your ambition will inspire others to follow your lead.',
        'A responsible decision will lead to lasting happiness.'
      ]
    },
    Aquarius: {
      element: 'Air',
      quality: 'Fixed',
      ruler: 'Uranus',
      traits: ['Progressive', 'Original', 'Independent', 'Humanitarian', 'Intellectual'],
      fortunes: [
        'Your innovative ideas will be recognized and implemented.',
        'A humanitarian cause will become your life\'s passion.',
        'Your unique perspective will solve a complex problem.',
        'Your independence will lead you to unexpected success.',
        'Your intellectual curiosity will open new career paths.'
      ]
    },
    Pisces: {
      element: 'Water',
      quality: 'Mutable',
      ruler: 'Neptune',
      traits: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle', 'Musical'],
      fortunes: [
        'Your artistic talents will be discovered and celebrated.',
        'Your intuition will guide you to make life-changing decisions.',
        'Your compassion will heal someone in need.',
        'A spiritual awakening will bring you inner peace.',
        'Your gentle nature will attract loving relationships.'
      ]
    }
  };
}

/**
 * Returns compatibility information for a given star sign
 * @param {string} starSign - The star sign to get compatibility for
 * @returns {Object} Compatibility object with best, good, and challenging friends
 */
function getCompatibility(starSign) {
  const compatibilityData = {
    Aries: {
      best: ['Leo', 'Sagittarius', 'Gemini'],
      good: ['Aquarius', 'Libra'],
      challenging: ['Cancer', 'Capricorn', 'Pisces']
    },
    Taurus: {
      best: ['Virgo', 'Capricorn', 'Cancer'],
      good: ['Pisces', 'Scorpio'],
      challenging: ['Leo', 'Aquarius', 'Aries']
    },
    Gemini: {
      best: ['Libra', 'Aquarius', 'Aries'],
      good: ['Leo', 'Sagittarius'],
      challenging: ['Virgo', 'Pisces', 'Scorpio']
    },
    Cancer: {
      best: ['Scorpio', 'Pisces', 'Taurus'],
      good: ['Virgo', 'Capricorn'],
      challenging: ['Aries', 'Libra', 'Gemini']
    },
    Leo: {
      best: ['Aries', 'Sagittarius', 'Gemini'],
      good: ['Libra', 'Aquarius'],
      challenging: ['Taurus', 'Scorpio', 'Cancer']
    },
    Virgo: {
      best: ['Taurus', 'Capricorn', 'Cancer'],
      good: ['Scorpio', 'Pisces'],
      challenging: ['Sagittarius', 'Gemini', 'Leo']
    },
    Libra: {
      best: ['Gemini', 'Aquarius', 'Leo'],
      good: ['Sagittarius', 'Aries'],
      challenging: ['Cancer', 'Capricorn', 'Taurus']
    },
    Scorpio: {
      best: ['Cancer', 'Pisces', 'Virgo'],
      good: ['Taurus', 'Capricorn'],
      challenging: ['Leo', 'Aquarius', 'Libra']
    },
    Sagittarius: {
      best: ['Aries', 'Leo', 'Libra'],
      good: ['Aquarius', 'Gemini'],
      challenging: ['Virgo', 'Pisces', 'Cancer']
    },
    Capricorn: {
      best: ['Taurus', 'Virgo', 'Scorpio'],
      good: ['Pisces', 'Cancer'],
      challenging: ['Aries', 'Libra', 'Gemini']
    },
    Aquarius: {
      best: ['Gemini', 'Libra', 'Sagittarius'],
      good: ['Aries', 'Leo'],
      challenging: ['Taurus', 'Scorpio', 'Cancer']
    },
    Pisces: {
      best: ['Cancer', 'Scorpio', 'Taurus'],
      good: ['Capricorn', 'Virgo'],
      challenging: ['Gemini', 'Sagittarius', 'Aries']
    }
  };

  return compatibilityData[starSign] || { best: [], good: [], challenging: [] };
}

/**
 * Generates a personalized future prediction
 * @param {string} starSign - User's star sign
 * @param {number} age - User's age
 * @returns {string} Future prediction
 */
function generateFuturePrediction(starSign, age) {
  const astrologyData = getAstrologyData();
  const signData = astrologyData[starSign];
  
  if (!signData) {
    return 'Unable to generate prediction for unknown star sign.';
  }

  // Select random traits and fortunes
  const randomTrait = signData.traits[Math.floor(Math.random() * signData.traits.length)];
  const randomFortune = signData.fortunes[Math.floor(Math.random() * signData.fortunes.length)];
  
  // Age-specific predictions
  let ageContext = '';
  if (age < 25) {
    ageContext = 'As a young person, ';
  } else if (age < 40) {
    ageContext = 'In your prime years, ';
  } else if (age < 60) {
    ageContext = 'With your life experience, ';
  } else {
    ageContext = 'With your mature wisdom, ';
  }

  return `${ageContext}your ${randomTrait.toLowerCase()} nature as a ${starSign} will guide you through the coming year. ${randomFortune} Your ruling planet ${signData.ruler} is aligned with the ${signData.element} element, bringing you the ${signData.quality.toLowerCase()} energy you need to succeed.`;
}

/**
 * Main function to run the astrology fortune teller
 */
function runAstrologyFortuneTeller() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('🌟 Welcome to the Astrology Fortune Teller! 🌟\n');

  rl.question('What is your name? ', (name) => {
    rl.question('What is your age? ', (age) => {
      rl.question('What is your birth date? (YYYY-MM-DD format, e.g., 1990-05-15) ', (birthDate) => {
        rl.question('What time were you born? (HH:MM format, e.g., 14:30) ', (birthTime) => {
          const ageNum = parseInt(age);
          
          if (!validateInput(name, ageNum, birthDate, birthTime)) {
            console.log('\n❌ Invalid input! Please check your information and try again.');
            rl.close();
            return;
          }

          // Extract month and day from birth date
          const [year, month, day] = birthDate.split('-').map(Number);
          const starSign = determineStarSign(month, day);
          const formattedTime = formatBirthTime(birthTime);
          const prediction = generateFuturePrediction(starSign, ageNum);
          const signData = getAstrologyData()[starSign];
          const compatibility = getCompatibility(starSign);

          console.log('\n' + '='.repeat(50));
          console.log('🔮 YOUR ASTROLOGICAL FORECAST 🔮');
          console.log('='.repeat(50));
          console.log(`Name: ${name}`);
          console.log(`Age: ${ageNum}`);
          console.log(`Birth Date: ${birthDate}`);
          console.log(`Birth Time: ${formattedTime}`);
          console.log(`Star Sign: ${starSign}`);
          console.log(`Element: ${signData.element}`);
          console.log(`Quality: ${signData.quality}`);
          console.log(`Ruling Planet: ${signData.ruler}`);
          console.log(`Key Traits: ${signData.traits.join(', ')}`);
          console.log('\n' + '='.repeat(50));
          console.log('👥 FRIENDSHIP COMPATIBILITY 👥');
          console.log('='.repeat(50));
          console.log(`Best Friends: ${compatibility.best.join(', ')}`);
          console.log(`Good Friends: ${compatibility.good.join(', ')}`);
          console.log(`Challenging: ${compatibility.challenging.join(', ')}`);
          console.log('\n' + '='.repeat(50));
          console.log('🌟 YOUR FUTURE PREDICTION 🌟');
          console.log('='.repeat(50));
          console.log(prediction);
          console.log('='.repeat(50));
          console.log('\n✨ Thank you for consulting the stars! ✨');

          rl.close();
        });
      });
    });
  });
}

module.exports = {
  determineStarSign,
  validateInput,
  formatBirthTime,
  getAstrologyData,
  getCompatibility,
  generateFuturePrediction,
  runAstrologyFortuneTeller
}; 