// Projects data
export const projects = [
    {
        id: 'motionboard',
        title: 'MotionBoard',
        description: 'MotionBoard is a BI tool that provides a single platform with all the functions you need to utilize data. Helped in developing front-end features and improving user experience for Astra Honda Motor',
        thumbnail: 'projects/images/motionboard.png',
        tags: ['Business Intelligence'],
        link: 'https://www.wingarc.com/en/product/motionboard/',
    },
    {
        id: 'workflow',
        title: 'Workflow',
        description: 'Built a real-time warehouse approval system as part of an internal logistics management tool to streamline operations and improve efficiency. working as a back-end developer using Express.js, and MySQL.',
        thumbnail: 'projects/images/workflow.png',
        tags: ['Next.js', 'Express.js', 'MySQL'],
    },
    {
        id: 'evo-gym',
        title: 'Evo Gym',
        description: 'A frontend web template for Gym Company. Built with Typescript, React.js and Tailwind CSS.',
        thumbnail: 'projects/images/evo-gym.png',
        tags: ['React.js', 'TypeScript', 'Tailwind CSS'],
        github: 'https://github.com/rifkymol/gym-typescript-react-tailwindcss',
        link: 'https://gym-typescript-react-tailwindcss.pages.dev/'
    },
    {
        id: 'f1-leaderboard',
        title: 'F1 Leaderboard',
        description: 'A web app that displays the current Formula 1 season standings using the FastF1. Built with Python and streamlit.',
        thumbnail: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        tags: ['API', 'Python', 'Streamlit'],
        github: 'https://github.com/rifkymol/f1-leaderboard',
        link: 'https://f1-leaderboard.streamlit.app/'
    },
];

// Blog posts data
export const blogPosts = [
    {
        id: 'building-with-astro',
        title: 'Building Personal Website with Astro',
        date: '2026-01-26',
        excerpt: 'Journey of migrating my personal website from HTML/CSS/JS to Astro framework, including challenges and learnings.',
        thumbnail: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        slug: 'building-with-astro'
    },
    {
        id: 'first-blog-post',
        title: 'My First Blog Post',
        date: '2026-01-07',
        excerpt: 'A quick introduction to what I will be writing about and my journey in tech...',
        thumbnail: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        slug: 'first-post'
    },
    {
        id: 'learning-python',
        title: 'Learning Python in 2026',
        date: '2026-01-05',
        excerpt: 'Thoughts on learning Python and building cool projects with AI and web development...',
        thumbnail: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        slug: 'learning-python'
    }
];

// Books data
export const books = [
    {
        id: 'the-book-you-wish-your-parents-had-read',
        title: 'The Book You Wish Your Parents Had Read',
        author: 'Philippa Perry',
        status: 'reading' as const,
        thumbnail: 'books/images/the-book-you-wish-your-parents-had-read.jpg',
    },    
    {
        id: 'harry-potter-and-the-chamber-of-secrets',
        title: 'Harry Potter and the Chamber of Secrets',
        author: 'J.K. Rowling',
        status: 'reading' as const,
        thumbnail: 'books/images/harry-potter-and-the-chamber-of-secrets.jpg'
    },
    {
        id: 'the-alchemist',
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        status: 'completed' as const,
        thumbnail: 'books/images/the-alchemist.png',
        rating: 4.5
    },
    {
        id: 'harry-potter-and-the-sorcerers-stone',
        title: 'Harry Potter and the Sorcerers Stone',
        author: 'J.K. Rowling',
        status: 'completed' as const,
        thumbnail: 'books/images/harry-potter-and-the-sorcerers-stone.jpg',
        rating: 4
    },
    {
        id: 'atomic-habits',
        title: 'Atomic Habits',
        author: 'James Clear',
        status: 'want' as const,
        thumbnail: 'books/images/atomic-habits.jpg',
    },
];

// Photography/Gallery data
export const gallery = [
    { src: 'hobbies/images/20250719_151134.jpg', caption: 'Cafe', tags: ['Cafe'] },
    { src: 'hobbies/images/Z.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/C.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/D.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/A.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/G.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/H.png', caption: '', tags: [] },
    { src: 'hobbies/images/I.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/J.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/K.jpg', caption: '', tags: [] },
    { src: 'hobbies/images/L.jpg', caption: '', tags: [] },
];
