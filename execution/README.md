# Execution Scripts

Deterministic Python scripts live here. These handle the actual work:
- API calls
- Data processing
- File operations
- Database interactions

### Guidelines
- Each script should be well-commented and self-contained
- Use `python-dotenv` to load variables from the root `.env` file
- Keep scripts focused — one script per task/tool
- Handle errors gracefully and return clear output
