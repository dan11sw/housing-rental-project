import * as React from 'react';
import CircularProgress, {
  CircularProgressProps,
} from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import styles from "./CircularWithValueLabel.module.css";

export interface ICircularWithValueLabelProps {
    progress: number;
}

const CircularProgressWithLabel = (
    props: CircularProgressProps & { value: number },
  ) => {
    return (
      <Box sx={{ position: 'fixed', left: '48%', top: '48%', zIndex: 999, display: 'inline-flex' }}>
        <CircularProgress size={70} variant="determinate" {...props} aria-valuemax={100} />
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography
            variant="caption"
            component="div"
            color="black"
            fontSize={16}
          >{`${Math.round(props.value)}%`}</Typography>
        </Box>
      </Box>
    );
  }

const CircularWithValueLabel: React.FC<ICircularWithValueLabelProps> = ({ progress }) => {
    return <CircularProgressWithLabel value={progress} />;
};


export default React.memo(CircularWithValueLabel);
