import Breadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";

import { Link } from "react-router-dom";

interface PathLinkProps {
    name: string;
}

function PathLink({ name }: PathLinkProps) {
    return (
        <Breadcrumbs
            separator="›"
            aria-label="breadcrumb"
            sx={{ mt: "15px", ml: '50px' }}
        >
            <Link
                to="/"
                style={{
                    textDecoration: "none",
                    color: "inherit",
                }}
            >
                <Typography
                    variant="body1"
                    sx={{
                        color: "primary.main",
                    }}
                >
                    ГЛАВНАЯ
                </Typography>
            </Link>

            <Typography
                variant="body1"
                sx={{ color: "black" }}
            >
                {name}
            </Typography>
        </Breadcrumbs>
    );
}

export default PathLink;