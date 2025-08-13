import { Box, Card, Typography, styled } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

import EarthIcon from 'src/assets/images/static/globe.svg';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { StyledComponent } from '@emotion/styled';

type IProps = {
  title: string;
  color: string;
  imgSrc?: string;
  value: any;
};

export const UInfoCard = ({ title, color, imgSrc = EarthIcon, value }: IProps): React.ReactElement => {
  return (
    <InfoCard className="info-card">
      <InfoSection>
        <Typography variant="h3" className="info-card__title">
          {title}
        </Typography>
        <Typography variant="h2" className="info-card__content">
          {value}
        </Typography>
        <MoreStats color={`${color}`}>
          <Link to={'#'} className="stats">
            More Stats
          </Link>
          <ArrowForwardIcon />
        </MoreStats>
      </InfoSection>
      <ImgSection color={color}>
        <img src={imgSrc} alt="" />
      </ImgSection>
    </InfoCard>
  );
};

const InfoCard = styled(Card)`
  padding: 20px 24px;
  box-shadow: 0px 2px 2px #00000029;
  border-radius: 5px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
`;

const MoreStats: StyledComponent<any> = styled(Box)`
  display: flex;
  column-gap: 8px;
  align-items: center;
  margin-top: 22px;

  .stats {
    color: ${(props) => props.color};
    font-size: 14px;
    line-height: 18px;
    text-align: left;
    font-weight: normal;
  }

  .MuiSvgIcon-root {
    width: 18px;
    color: ${(props) => props.color};
  }
`;

const InfoSection = styled(Box)`
  .info-card {
    &__title {
      font-weight: 600;
      color: #0a0b45;
      font-size: 16px;
      text-align: left;
      line-height: 20px;
    }

    &__content {
      font-size: 40px;
      font-weight: bold;
      line-height: 48px;
      color: #0a0b45;
      text-align: left;
    }
  }
`;

const ImgSection: StyledComponent<any> = styled(Box)`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${(props) => props.color};
  display: grid;
  place-items: center;

  img {
    width: 25px;
    height: 25px;
  }
`;
