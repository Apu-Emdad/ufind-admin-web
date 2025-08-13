import { Box, Card, Typography, styled } from '@mui/material';
import React from 'react';

import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

type IProps = {
  title: string;
  value: string;
  percentage?: string;
  children?: any;
};

export const UChartParentCard = ({ title, value, percentage, children }: IProps): React.ReactElement => {
  return (
    <InfoCard className="chart-parent-card">
      <InfoSection>
        <Typography variant="h3" className="chart-parent-card__title">
          {title}
        </Typography>
        <Typography variant="h2" className="chart-parent-card__content">
          {value}
          {percentage ? (
            <span>
              <ArrowUpwardIcon /> {percentage}%
            </span>
          ) : null}
        </Typography>
      </InfoSection>
      <ChartSection>{children?.length && children?.length > 0 ? [...children] : children}</ChartSection>
    </InfoCard>
  );
};

const ChartSection = styled(Box)``;

const InfoCard = styled(Card)`
  padding: 20px 24px;
  box-shadow: 0px 2px 2px #00000029;
  border-radius: 5px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;

  .u-chart-div {
    &__img-parent {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: #dddddd;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: grid;
      place-items: center;

      &__child {
        width: 94%;
        height: 94%;
        background: #fff;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
    }
  }
`;

const InfoSection = styled(Box)`
  .chart-parent-card {
    &__title {
      font-weight: 600;
      color: #0a0b45;
      font-size: 16px;
      text-align: left;
      line-height: 20px;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        width: 4px;
        height: 30px;
        background: #186ade;
        top: -5px;
        left: -10px;
      }
    }

    &__content {
      font-size: 40px;
      font-weight: bold;
      line-height: 48px;
      color: #0a0b45;
      text-align: left;

      span {
        margin-left: 10px;
        font-weight: normal;
        font-size: 12px;
        color: #186ade;
        line-height: 20px;
        text-align: left;

        .MuiSvgIcon-root {
          color: #186ade;
          width: 15px;
          margin-top: -7px;
        }
      }
    }
  }
`;
