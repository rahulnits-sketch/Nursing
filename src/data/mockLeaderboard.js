export const mockRankers = [
  { rank: 1, name: "Pooja Sharma", score: 5.0, accuracy: "100%", timeTaken: "06:12", state: "Rajasthan", avatar: "👩‍⚕️" },
  { rank: 2, name: "Rahul Verma", score: 4.67, accuracy: "100%", timeTaken: "07:45", state: "Delhi", avatar: "👨‍⚕️" },
  { rank: 3, name: "Ananya Patel", score: 4.67, accuracy: "100%", timeTaken: "08:10", state: "Gujarat", avatar: "👩‍⚕️" },
  { rank: 4, name: "Deepak Choudhary", score: 4.34, accuracy: "90%", timeTaken: "09:20", state: "Haryana", avatar: "👨‍⚕️" },
  { rank: 5, name: "Sneha Mukherjee", score: 4.34, accuracy: "90%", timeTaken: "10:05", state: "West Bengal", avatar: "👩‍⚕️" },
  { rank: 6, name: "Kiran Bala", score: 4.01, accuracy: "85%", timeTaken: "08:50", state: "Punjab", avatar: "👩‍⚕️" },
  { rank: 7, name: "Manoj Kumar", score: 4.01, accuracy: "85%", timeTaken: "11:15", state: "Uttar Pradesh", avatar: "👨‍⚕️" },
  { rank: 8, name: "Sunita Yadav", score: 3.68, accuracy: "80%", timeTaken: "09:40", state: "Bihar", avatar: "👩‍⚕️" },
  { rank: 9, name: "Amit Bishnoi", score: 3.68, accuracy: "80%", timeTaken: "12:02", state: "Rajasthan", avatar: "👨‍⚕️" },
  { rank: 10, name: "Preeti Singh", score: 3.35, accuracy: "75%", timeTaken: "10:30", state: "Madhya Pradesh", avatar: "👩‍⚕️" },
];

/**
 * Calculates user rank among all participants dynamically based on user's score
 */
export function calculateRankStats(userScore, totalQuestions = 5, totalParticipants = 1420) {
  const roundedScore = Number(userScore.toFixed(2));
  
  // Realistic rank distribution for competitive nursing exams
  let calculatedRank;
  let percentile;

  if (roundedScore >= 5.0) {
    calculatedRank = Math.floor(Math.random() * 3) + 1; // Rank 1 - 3
    percentile = 99.8;
  } else if (roundedScore >= 4.3) {
    calculatedRank = Math.floor(Math.random() * 25) + 4; // Rank 4 - 28
    percentile = 98.2;
  } else if (roundedScore >= 3.6) {
    calculatedRank = Math.floor(Math.random() * 60) + 35; // Rank 35 - 95
    percentile = 94.5;
  } else if (roundedScore >= 2.6) {
    calculatedRank = Math.floor(Math.random() * 150) + 120; // Rank 120 - 270
    percentile = 85.0;
  } else if (roundedScore >= 1.5) {
    calculatedRank = Math.floor(Math.random() * 300) + 380; // Rank 380 - 680
    percentile = 68.4;
  } else if (roundedScore > 0) {
    calculatedRank = Math.floor(Math.random() * 400) + 750; // Rank 750 - 1150
    percentile = 42.1;
  } else {
    calculatedRank = Math.floor(Math.random() * 150) + 1250;
    percentile = 12.0;
  }

  return {
    rank: calculatedRank,
    totalParticipants,
    percentile: Math.min(99.9, Math.max(5.0, percentile)),
    topScore: 5.0,
    averageScore: 2.68
  };
}
