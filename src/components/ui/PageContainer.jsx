import { Container } from "@mui/material";

function PageContainer({ children }) {
    return (
        <Container sx={{ mt: 4 }}>
            {children}
        </Container>
    );
}

export default PageContainer;