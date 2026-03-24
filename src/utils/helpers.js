export const getStatusColor = (status) => {
  switch (status) {
    case 'Applied':
      return 'var(--color-teal)';
    case 'Interviewing':
      return 'var(--color-amber)';
    case 'Offer':
      return 'var(--color-green)';
    case 'Rejected':
      return 'var(--color-red)';
    default:
      return 'var(--color-gray)';
  }
};

export const getPlatformIcon = (platform) => {
  switch (platform) {
    case 'LinkedIn':
      return '👔';
    case 'Company Website':
      return '🌐';
    case 'Referral':
      return '🤝';
    case 'Job Board':
      return '📋';
    default:
      return '📝';
  }
};
