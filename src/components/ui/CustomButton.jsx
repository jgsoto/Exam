import { Button } from "@mui/material";

function CustomButton({ children, onClick }) {
    return (
        <Button
            variant="contained"
            onClick={onClick}
            sx={{
                borderRadius: 2,
                textTransform: "none",
            }}
        >
            {children}
        </Button>
    );
}

export default CustomButton;