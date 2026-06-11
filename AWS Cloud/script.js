document.addEventListener('DOMContentLoaded', () => {
    // 1. YOUR EXISTING TIMELINE LOGIC
    const timelineHeaders = document.querySelectorAll('.timeline-header');
    timelineHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const targetId = header.getAttribute('data-target');
            const content = document.getElementById(targetId);
            const parentItem = header.closest('.timeline-item');

            if (content.classList.contains('show')) {
                content.classList.remove('show');
                parentItem.classList.remove('active');
            } else {
                document.querySelectorAll('.timeline-content').forEach(item => item.classList.remove('show'));
                document.querySelectorAll('.timeline-item').forEach(node => node.classList.remove('active'));
                content.classList.add('show');
                parentItem.classList.add('active');
            }
        });
    });

    // 2. NEW VISITOR COUNTER LOGIC
    fetchVisitorCount();
});

// Define the function outside, or inside the listener if you prefer
async function fetchVisitorCount() {
    const COUNTER_API_URL = 'https://j2xsduvywrw3qfyzqe6y2iv3640puzff.lambda-url.us-east-1.on.aws/'; // Replace with your real URL!
    
    try {
        const response = await fetch(COUNTER_API_URL, { method: 'POST' });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        const data = await response.json();
        // Assuming your Lambda returns: {"count": 1}
        document.getElementById('visit-count').textContent = data.count.toLocaleString();
    } catch (error) {
        console.error("Could not fetch views:", error);
        document.getElementById('visit-count').textContent = '—';
    }
}