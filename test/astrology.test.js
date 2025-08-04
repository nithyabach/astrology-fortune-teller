const { 
  determineStarSign, 
  generateFuturePrediction, 
  validateInput, 
  formatBirthTime,
  getAstrologyData,
  getCompatibility 
} = require('../src/astrology');

describe('Astrology Fortune Teller', () => {
  describe('determineStarSign', () => {
    test('should return Aries for March 21 - April 19', () => {
      expect(determineStarSign(3, 21)).toBe('Aries');
      expect(determineStarSign(4, 15)).toBe('Aries');
      expect(determineStarSign(4, 19)).toBe('Aries');
    });

    test('should return Taurus for April 20 - May 20', () => {
      expect(determineStarSign(4, 20)).toBe('Taurus');
      expect(determineStarSign(5, 10)).toBe('Taurus');
      expect(determineStarSign(5, 20)).toBe('Taurus');
    });

    test('should return Gemini for May 21 - June 20', () => {
      expect(determineStarSign(5, 21)).toBe('Gemini');
      expect(determineStarSign(6, 10)).toBe('Gemini');
      expect(determineStarSign(6, 20)).toBe('Gemini');
    });

    test('should return Cancer for June 21 - July 22', () => {
      expect(determineStarSign(6, 21)).toBe('Cancer');
      expect(determineStarSign(7, 10)).toBe('Cancer');
      expect(determineStarSign(7, 22)).toBe('Cancer');
    });

    test('should return Leo for July 23 - August 22', () => {
      expect(determineStarSign(7, 23)).toBe('Leo');
      expect(determineStarSign(8, 10)).toBe('Leo');
      expect(determineStarSign(8, 22)).toBe('Leo');
    });

    test('should return Virgo for August 23 - September 22', () => {
      expect(determineStarSign(8, 23)).toBe('Virgo');
      expect(determineStarSign(9, 10)).toBe('Virgo');
      expect(determineStarSign(9, 22)).toBe('Virgo');
    });

    test('should return Libra for September 23 - October 22', () => {
      expect(determineStarSign(9, 23)).toBe('Libra');
      expect(determineStarSign(10, 10)).toBe('Libra');
      expect(determineStarSign(10, 22)).toBe('Libra');
    });

    test('should return Scorpio for October 23 - November 21', () => {
      expect(determineStarSign(10, 23)).toBe('Scorpio');
      expect(determineStarSign(11, 10)).toBe('Scorpio');
      expect(determineStarSign(11, 21)).toBe('Scorpio');
    });

    test('should return Sagittarius for November 22 - December 21', () => {
      expect(determineStarSign(11, 22)).toBe('Sagittarius');
      expect(determineStarSign(12, 10)).toBe('Sagittarius');
      expect(determineStarSign(12, 21)).toBe('Sagittarius');
    });

    test('should return Capricorn for December 22 - January 19', () => {
      expect(determineStarSign(12, 22)).toBe('Capricorn');
      expect(determineStarSign(1, 10)).toBe('Capricorn');
      expect(determineStarSign(1, 19)).toBe('Capricorn');
    });

    test('should return Aquarius for January 20 - February 18', () => {
      expect(determineStarSign(1, 20)).toBe('Aquarius');
      expect(determineStarSign(2, 10)).toBe('Aquarius');
      expect(determineStarSign(2, 18)).toBe('Aquarius');
    });

    test('should return Pisces for February 19 - March 20', () => {
      expect(determineStarSign(2, 19)).toBe('Pisces');
      expect(determineStarSign(3, 10)).toBe('Pisces');
      expect(determineStarSign(3, 20)).toBe('Pisces');
    });
  });

  describe('validateInput', () => {
    test('should return true for valid inputs', () => {
      expect(validateInput('John', 25, '1998-03-15', '14:30')).toBe(true);
      expect(validateInput('Jane', 30, '1993-07-22', '09:15')).toBe(true);
    });

    test('should return false for invalid name', () => {
      expect(validateInput('', 25, '1998-03-15', '14:30')).toBe(false);
      expect(validateInput(null, 25, '1998-03-15', '14:30')).toBe(false);
    });

    test('should return false for invalid age', () => {
      expect(validateInput('John', -5, '1998-03-15', '14:30')).toBe(false);
      expect(validateInput('John', 150, '1998-03-15', '14:30')).toBe(false);
      expect(validateInput('John', 'abc', '1998-03-15', '14:30')).toBe(false);
    });

    test('should return false for invalid date format', () => {
      expect(validateInput('John', 25, 'invalid-date', '14:30')).toBe(false);
      expect(validateInput('John', 25, '1998/03/15', '14:30')).toBe(false);
    });

    test('should return false for invalid time format', () => {
      expect(validateInput('John', 25, '1998-03-15', '25:30')).toBe(false);
      expect(validateInput('John', 25, '1998-03-15', '14:60')).toBe(false);
      expect(validateInput('John', 25, '1998-03-15', 'invalid')).toBe(false);
    });
  });

  describe('formatBirthTime', () => {
    test('should format time correctly', () => {
      expect(formatBirthTime('14:30')).toBe('2:30 PM');
      expect(formatBirthTime('09:15')).toBe('9:15 AM');
      expect(formatBirthTime('00:00')).toBe('12:00 AM');
      expect(formatBirthTime('23:45')).toBe('11:45 PM');
    });
  });

  describe('getAstrologyData', () => {
    test('should return astrology data for all signs', () => {
      const data = getAstrologyData();
      expect(data).toHaveProperty('Aries');
      expect(data).toHaveProperty('Taurus');
      expect(data).toHaveProperty('Gemini');
      expect(data).toHaveProperty('Cancer');
      expect(data).toHaveProperty('Leo');
      expect(data).toHaveProperty('Virgo');
      expect(data).toHaveProperty('Libra');
      expect(data).toHaveProperty('Scorpio');
      expect(data).toHaveProperty('Sagittarius');
      expect(data).toHaveProperty('Capricorn');
      expect(data).toHaveProperty('Aquarius');
      expect(data).toHaveProperty('Pisces');
    });

    test('should have required properties for each sign', () => {
      const data = getAstrologyData();
      const signs = Object.keys(data);
      
      signs.forEach(sign => {
        expect(data[sign]).toHaveProperty('element');
        expect(data[sign]).toHaveProperty('quality');
        expect(data[sign]).toHaveProperty('ruler');
        expect(data[sign]).toHaveProperty('traits');
        expect(data[sign]).toHaveProperty('fortunes');
        expect(Array.isArray(data[sign].traits)).toBe(true);
        expect(Array.isArray(data[sign].fortunes)).toBe(true);
      });
    });
  });

  describe('generateFuturePrediction', () => {
    test('should return a prediction string', () => {
      const prediction = generateFuturePrediction('Aries', 25);
      expect(typeof prediction).toBe('string');
      expect(prediction.length).toBeGreaterThan(0);
    });

    test('should include age-specific predictions', () => {
      const predictionYoung = generateFuturePrediction('Taurus', 20);
      const predictionOld = generateFuturePrediction('Taurus', 60);
      
      expect(predictionYoung).toContain('young');
      expect(predictionOld).toContain('mature');
    });

    test('should include star sign specific content', () => {
      const ariesPrediction = generateFuturePrediction('Aries', 25);
      const cancerPrediction = generateFuturePrediction('Cancer', 25);
      
      expect(ariesPrediction).toContain('Aries');
      expect(cancerPrediction).toContain('Cancer');
    });
  });

  describe('getCompatibility', () => {
    test('should return compatibility for all signs', () => {
      const compatibility = getCompatibility('Aries');
      expect(typeof compatibility).toBe('object');
      expect(compatibility).toHaveProperty('best');
      expect(compatibility).toHaveProperty('good');
      expect(compatibility).toHaveProperty('challenging');
    });

    test('should return best friends for each sign', () => {
      const ariesCompatibility = getCompatibility('Aries');
      const taurusCompatibility = getCompatibility('Taurus');
      
      expect(Array.isArray(ariesCompatibility.best)).toBe(true);
      expect(Array.isArray(taurusCompatibility.best)).toBe(true);
      expect(ariesCompatibility.best.length).toBeGreaterThan(0);
      expect(taurusCompatibility.best.length).toBeGreaterThan(0);
    });

    test('should not include self in compatibility lists', () => {
      const ariesCompatibility = getCompatibility('Aries');
      expect(ariesCompatibility.best).not.toContain('Aries');
      expect(ariesCompatibility.good).not.toContain('Aries');
      expect(ariesCompatibility.challenging).not.toContain('Aries');
    });
  });
}); 