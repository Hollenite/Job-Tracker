import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
});

export const fetchPlaceholderApplications = async () => {
  try {
    const response = await api.get('/products?limit=8');
    const products = response.data.products;
    
    const statuses = ['Applied', 'Interviewing', 'Offer', 'Rejected'];
    const platforms = ['LinkedIn', 'Company Website', 'Referral', 'Job Board'];
    
    return products.map((product, index) => {
      const companyDomain = product.brand ? product.brand.toLowerCase().replace(/\s+/g, '') + '.com' : 'example.com';
      const randomStatus = statuses[index % statuses.length];
      const randomPlatform = platforms[index % platforms.length];
      
      const appliedDate = new Date();
      appliedDate.setDate(appliedDate.getDate() - (index * 5));
      
      let interviewDate = null;
      if (randomStatus === 'Interviewing' || randomStatus === 'Offer') {
        interviewDate = new Date(appliedDate);
        interviewDate.setDate(interviewDate.getDate() + 7);
      }
      
      return {
        id: crypto.randomUUID(),
        company: product.brand || `Company ${index + 1}`,
        domain: companyDomain,
        role: `Software Engineer - ${product.title}`,
        location: index % 2 === 0 ? 'Remote' : 'On-site',
        salary: `$${(product.price * 100).toLocaleString()} - $${(product.price * 120).toLocaleString()}`,
        platform: randomPlatform,
        status: randomStatus,
        appliedDate: appliedDate.toISOString(),
        interviewDate: interviewDate ? interviewDate.toISOString() : null,
        notes: product.description.substring(0, 100),
        bookmarked: index % 3 === 0
      };
    });
  } catch (error) {
    return [];
  }
};

export default api;
