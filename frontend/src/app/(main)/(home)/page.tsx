'use client';

import { useState, useEffect, useCallback } from 'react';
import { Typography } from 'antd';
import { Idea } from '@/interfaces/Idea';
import { Loader } from '@/ui/loader/Loader';
import { IdeaCard } from '@/components/ideaCard/IdeaCard';
import api from '../../../../axiosConfig';
import './home.css';

const { Title } = Typography;

export default function Home() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [userIp, setUserIp] = useState<string | null>(null);

  const getIdeas = useCallback(async () => {
    setIsLoading(true);

    try {
      const { data: newIdeas } = await api.get(`/ideas`);
      setIdeas(newIdeas);
    } catch {
      setError('Failed to load ideas!');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getIdeas();
  }, [getIdeas]);

  useEffect(() => {
    const getUserIp = async () => {
      try {
        const res = await fetch('https://api.ipify.org?format=json');
        const data = await res.json();
        setUserIp(data.ip);
      } catch {
        setUserIp(null);
      }
    };

    getUserIp();
  }, []);

  const renderContent = () => {
    if (isLoading) return <Loader />;
    if (error)
      return (
        <Title level={3} style={{ textAlign: 'center', color: 'var(--red-color)' }}>
          {error}
        </Title>
      );

    return (
      <div className='home_ideas_grid'>
        {ideas.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} userIp={userIp} setIdeas={setIdeas} />
        ))}
      </div>
    );
  };

  return (
    <div>
      <Title level={1} style={{ textAlign: 'center', margin: '0 0 20px 0' }}>
        Home
      </Title>
      {renderContent()}
    </div>
  );
}
