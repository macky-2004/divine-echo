# System Architecture: Divine Echo

## Overview of the Tabernacle
The Divine Echo architecture is a harmonious union between a dynamic React frontend and a resilient Supabase backend. This modern infrastructure ensures high availability, secure data transit, and an immersive user experience adhering to our "Sacred Light" aesthetic.

## Frontend to Backend Communion (React -> Supabase)
1. **The Client Interface**: Built with React and Tailwind CSS, deployed on Netlify for edge-optimized delivery of high-definition parallax assets and font files.
2. **The Supabase Integration**: The React application interfaces with Supabase using the `@supabase/supabase-js` client.
3. **Data Transit**: We utilize Supabase's auto-generated REST APIs over secure HTTPS. Row Level Security (RLS) policies guard user-specific data (like 'The Lantern’s Path' progress), ensuring that only authenticated shepherds can modify their journey.

## The Daily Manna Logic (Temporal Fetching)
The "Daily Manna" component is designed to pull fresh spiritual nourishment every 24 hours.
1. **Client-Side Trigger**: Upon application load, the React frontend determines the user's current local date (`YYYY-MM-DD`).
2. **The Query**: A Supabase query is dispatched: `supabase.from('daily_manna').select('*').eq('date', currentDate).single()`.
3. **Caching**: To prevent redundant network calls, React Query (or SWR) caches the response for the remainder of the day.
4. **Resilience**: If a specific date lacks an entry, a fallback mechanism retrieves a "Timeless Promise" (a default verse and prayer) so the teacher is never left wanting.

## The Divine Appointment: 3D Parallax Logic
The Hero section utilizes a cinematic parallax effect to establish a sense of awe and reverence.
1. **Structural Layers**: The section is composed of layered DOM elements.
   - *Deep Background*: The base layer (e.g., the Ancient Stone Cathedral image).
   - *Middle Ground*: The "Divine Light Beam" radiating dynamically.
   - *Foreground*: The "YOU ARE CHOSEN" typography and Call-to-Action.
2. **Scroll Event Tracking**: A React `useEffect` hook listens to the `window.scrollY` event.
3. **Transform Computation**: As the user scrolls, a multiplier is applied to the scroll depth to calculate a `transform: translateY()` value for each layer. The deep background translates slower (e.g., `scrollY * 0.2`) than the foreground components, creating the optical illusion of depth.
4. **Performance Grace**: The `transform` and `opacity` CSS properties are exclusively utilized, allowing the browser to offload rendering to the GPU, ensuring a sacred, stutter-free 60fps scroll experience.
