import { useEffect } from 'react';

export const MouseFollower = () => {
    useEffect(() => {
        // Ensure default cursor is always visible
        document.body.style.cursor = 'default';
        
        // Cleanup
        return () => {
            document.body.style.cursor = '';
        };
    }, []);

    // Return null since we don't need to render anything
    return null;
};
