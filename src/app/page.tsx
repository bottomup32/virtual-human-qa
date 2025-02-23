import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  
  useEffect(() => {
    router.push('/qa-generation');
  }, [router]);

  // 리다이렉션 중에 보여줄 로딩 상태
  return <div>Loading...</div>;
} 