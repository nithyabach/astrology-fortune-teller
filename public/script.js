// Astrology data and functions
const astrologyData = {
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

// Function to determine star sign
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

// Function to format birth time
function formatBirthTime(time) {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

// Function to generate future prediction
function generateFuturePrediction(starSign, age) {
    const signData = astrologyData[starSign];
    
    if (!signData) {
        return 'Unable to generate prediction for unknown star sign.';
    }

    const randomTrait = signData.traits[Math.floor(Math.random() * signData.traits.length)];
    const randomFortune = signData.fortunes[Math.floor(Math.random() * signData.fortunes.length)];
    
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

// Function to get compatibility
function getCompatibility(starSign) {
    return compatibilityData[starSign] || { best: [], good: [], challenging: [] };
}

// Function to validate input
function validateInput(name, age, birthDate, birthTime) {
    if (!name || name.trim() === '') return false;
    if (age < 0 || age > 120) return false;
    if (!birthDate) return false;
    if (!birthTime) return false;
    return true;
}

// Function to show form
function showForm() {
    document.getElementById('formContainer').style.display = 'block';
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('fortuneForm').reset();
}

// Function to show results
function showResults(data) {
    document.getElementById('formContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'block';
    
    // Populate results
    document.getElementById('resultName').textContent = data.name;
    document.getElementById('resultAge').textContent = data.age;
    document.getElementById('resultBirthDate').textContent = data.birthDate;
    document.getElementById('resultBirthTime').textContent = data.formattedTime;
    document.getElementById('resultStarSign').textContent = data.starSign;
    document.getElementById('resultElement').textContent = data.element;
    document.getElementById('resultQuality').textContent = data.quality;
    document.getElementById('resultRuler').textContent = data.ruler;
    document.getElementById('resultTraits').textContent = data.traits.join(', ');
    document.getElementById('resultBestFriends').textContent = data.compatibility.best.join(', ');
    document.getElementById('resultGoodFriends').textContent = data.compatibility.good.join(', ');
    document.getElementById('resultChallenging').textContent = data.compatibility.challenging.join(', ');
    document.getElementById('resultPrediction').textContent = data.prediction;
}

// Form submission handler
document.getElementById('fortuneForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const age = parseInt(formData.get('age'));
    const birthDate = formData.get('birthDate');
    const birthTime = formData.get('birthTime');
    
    if (!validateInput(name, age, birthDate, birthTime)) {
        alert('Please check your information and try again.');
        return;
    }
    
    // Extract month and day from birth date
    const [year, month, day] = birthDate.split('-').map(Number);
    const starSign = determineStarSign(month, day);
    const formattedTime = formatBirthTime(birthTime);
    const prediction = generateFuturePrediction(starSign, age);
    const signData = astrologyData[starSign];
    const compatibility = getCompatibility(starSign);
    
    const resultData = {
        name,
        age,
        birthDate,
        formattedTime,
        starSign,
        element: signData.element,
        quality: signData.quality,
        ruler: signData.ruler,
        traits: signData.traits,
        compatibility,
        prediction
    };
    
    showResults(resultData);
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to form inputs
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
    
    // Add click effect to submit button
    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}); 