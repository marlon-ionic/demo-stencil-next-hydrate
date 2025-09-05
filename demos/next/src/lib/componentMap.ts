import MyComponentDemo from '@/components/MyComponentDemo';
import MyCounterDemo from '@/components/MyCounterDemo';

// Create the map
// The key is the URL slug you want to use
// The value is the actual imported component
export const componentMapObject = new Map<string, any>([
  ['my-component', MyComponentDemo],
  ['my-counter', MyCounterDemo]
]);


// // Define a type for our component map for better type-safety
// type ComponentMap = {
//   [key: string]: ComponentType<any>;
// };

// // Create the map object
// // The keys are the URL slugs (e.g., /profile-card)
// // The values use dynamic() to lazy-load the components
// export const componentMap: ComponentMap = {
//   'my-component': dynamic(() => import('@sencillo/react').then(m => m.MyComponent)),
//   'my-counter': dynamic(() => import('@sencillo/react').then(m => m.MyCounter))
// };

// // Also export the keys for generating static paths if needed
// export const componentKeys = Object.keys(componentMap);