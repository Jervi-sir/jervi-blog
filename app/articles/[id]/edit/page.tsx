'use client';

import ArticleFormScreen from '../../new/page';
import { useParams } from 'next/navigation';
// import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';

const EditArticlePage = () => {
  const params = useParams();
  const id = params.id as string;
  // const { data: session, status } = useSession();
  const [articleId, setArticleId] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      setArticleId(id);
    }
  }, [id]);

  // if (status === 'loading') return <p>Loading...</p>;
  // if (!session || session.user.role !== 'admin') {
  //   return <p>Access denied. Admins only.</p>;
  // }

  return <ArticleFormScreen articleId={articleId} />;
};

export default EditArticlePage;