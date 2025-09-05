import { componentMapObject } from '@/lib/componentMap';

export default async function Home({ params }: { params: { componentId: string } }) {
     const { componentId } = await params;
  // Look up the component in the map
  const Component = componentMapObject.get(componentId);
  if (!Component) {
    console.warn(`Component not found for id: ${componentId}`);
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 justify-center items-center">
        {Component ? (
          <Component />
        ) : (
          <div className="text-center p-6 border rounded text-gray-600">
            <h2 className="text-xl font-semibold">Component not found</h2>
            <p className="mt-2">No component is registered for &quot;{componentId}&quot;.</p>
          </div>
        )}
      </main>
    </div>
  );
}
