import { SelectChangeEvent, Select, MenuItem, Button } from '@mui/material';
import { TablePaginationActionsProps } from '@mui/material/TablePagination/TablePaginationActions';
import { FooterSection, EntriesSection, PrevNextBtnSection } from './styled';
import ArrowRightIcon from 'src/assets/images/static/arrow_right.svg';

interface CustomTablePaginationActionsProps extends TablePaginationActionsProps {
  rowsPerPage: number;
  onRowsPerPageChange: (event: SelectChangeEvent<number>) => void;
}

const CustomTablePaginationActions: React.FC<CustomTablePaginationActionsProps> = (props) => {
  const { count, page, rowsPerPage, onPageChange, onRowsPerPageChange } = props;

  const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page + 1);
  };

  return (
    <FooterSection>
      <EntriesSection>
        <h2>
          Showing {rowsPerPage} Entries{' '}
          <span>
            <img src={ArrowRightIcon} alt="" />
          </span>
        </h2>
        <Select value={rowsPerPage} onChange={onRowsPerPageChange} variant="standard">
          {[5, 10, 25].map((rowsPerPageOption) => (
            <MenuItem key={rowsPerPageOption} value={rowsPerPageOption}>
              {rowsPerPageOption}
            </MenuItem>
          ))}
        </Select>
      </EntriesSection>
      <PrevNextBtnSection>
        <Button onClick={handleBackButtonClick} disabled={page === 0}>
          Previous
        </Button>
        <Button onClick={handleNextButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1}>
          Next
        </Button>
      </PrevNextBtnSection>
    </FooterSection>
  );
};

export default CustomTablePaginationActions;
