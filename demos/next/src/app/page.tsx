import { MyComponent, MyCounter } from '@sencillo/react';

export default async function Home({ params }: { params: { viewType: string } }) {
  console.log('viewType', params.viewType);
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 justify-center items-center">
        <MyComponent first="John" middle="Q." last="Public"></MyComponent>
        <MyCounter startCount={3}></MyCounter>
        
        <MyComponent first="John" middle="M." last="Doe"></MyComponent>
        <MyCounter startCount={5}></MyCounter>
      </main>
    </div>
  );
}
