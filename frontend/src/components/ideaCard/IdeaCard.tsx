'use client';

import React, { Dispatch, SetStateAction } from 'react';
import { Card, Button, Typography, Space, message, Tooltip } from 'antd';
import { LikeOutlined } from '@ant-design/icons';
import { Idea } from '@/interfaces/Idea';
import api, { getAxiosErrorMessage } from '../../../axiosConfig';
import './ideaCard.css';

const { Title, Paragraph } = Typography;

interface Props {
  idea: Idea;
  userIp: string | null;
  setIdeas: Dispatch<SetStateAction<Idea[]>>;
}

export const IdeaCard = React.memo(({ idea, userIp, setIdeas }: Props) => {
  const { id, votes } = idea;
  const [messageApi, contextHolder] = message.useMessage({ maxCount: 2, duration: 5 });

  const voteHandler = async () => {
    try {
      const { data } = await api.post(`/votes/${id}`);
      setIdeas((prevIdeas) =>
        prevIdeas.map((ideaItem) =>
          ideaItem.id === id
            ? {
                ...ideaItem,
                votes: [...(ideaItem.votes || []), data],
              }
            : ideaItem,
        ),
      );
    } catch (err: unknown) {
      messageApi.open({
        type: 'error',
        content: getAxiosErrorMessage(err),
      });
    }
  };

  const hasVoted = votes?.some((vote) => vote.ipAddress === userIp);

  return (
    <Card className='idea_card'>
      {contextHolder}

      <Space direction='vertical' style={{ width: '100%' }}>
        <div className='idea_card_main'>
          <Tooltip title={idea.title}>
            <Title level={4} className='idea_card_title' ellipsis>
              {idea.title}
            </Title>
          </Tooltip>

          <Tooltip title={hasVoted ? 'You have already voted for this idea!' : 'Vote for this idea'} mouseEnterDelay={0.5}>
            <Button
              className='vote_button'
              type='primary'
              icon={<LikeOutlined />}
              onClick={voteHandler}
              disabled={hasVoted}
            >
              {hasVoted ? 'Voted' : 'Like'} ({votes?.length})
            </Button>
          </Tooltip>
        </div>

        <Paragraph className='idea_description'>
          {idea.description || 'No description provided'}
        </Paragraph>
      </Space>
    </Card>
  );
});

IdeaCard.displayName = 'IdeaCard';
