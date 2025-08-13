import Alert from '@mui/material/Alert';

type IProp = {
  listTitle: string;
};

export function NoDataFound({ listTitle }: IProp) {
  return (
    <div>
      <Alert severity="info">Sorry, no data found for {listTitle}.</Alert>
    </div>
  );
}
