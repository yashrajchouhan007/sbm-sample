import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { Box, Button, IconButton } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { debounce } from 'lodash';

// project import
import MainCard from 'components/MainCard';
import { addProject, updateProject, getProjects, disableProject } from 'redux/projectSlice';
import ProjectForm from './projects-forms/ProjectForm';
import Search from 'components/Search';

// ==============================|| PROJECTS PAGE ||============================== //

export default function Projects() {
  const dispatch = useDispatch();
  const { projects, isLoading, error } = useSelector((state) => state.project);
  const [searchQuery, setSearchQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = () => {
    setOpen(true);
  };

  const handleOpenEditModal = (project) => {
    setSelectedProject(project);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
    }, 300);
  };

  const handleAddProject = async (values) => {
    try {
      await dispatch(addProject(values)).unwrap();
      toast.success('Project added successfully!');
      dispatch(getProjects());
    } catch (error) {
      toast.error(error || 'Failed to add project. Please try again.');
    }
  };

  const handleEditProject = async (values) => {
    try {
      await dispatch(updateProject({ projectId: selectedProject.id, ...values })).unwrap();
      toast.success('Project updated successfully!');
      dispatch(getProjects());
    } catch (error) {
      toast.error(error || 'Failed to update project. Please try again.');
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return;
    }
    try {
      await dispatch(disableProject(projectId)).unwrap();
      toast.success('Project deleted successfully!');
      dispatch(getProjects());
    } catch (error) {
      toast.error(error || 'Failed to delete project. Please try again.');
    }
  };

  useEffect(() => {
    const fetchProjects = async () => {
      await dispatch(getProjects(searchQuery));
    };

    fetchProjects();
  }, [dispatch, searchQuery]);

  const handleSearch = debounce((value) => {
    setSearchQuery(value);
  }, 500); // Use lodash debounce

  const columns = [
    {
      field: 'serialNo',
      headerName: 'S.No',
      width: 100,
      renderCell: (params) => params.api.getAllRowIds().indexOf(params.row.id) + 1
    },
    { field: 'name', headerName: 'Project Name', width: 200 },
    { field: 'description', headerName: 'Description', width: 300 },
    {
      field: 'action',
      headerName: 'Actions',
      width: 100,
      renderCell: (params) => (
        <>
          <IconButton aria-label="edit project" color="secondary" onClick={() => handleOpenEditModal(params.row)}>
            <EditOutlined />
          </IconButton>
          <IconButton aria-label="delete project" color="secondary" onClick={() => handleDeleteProject(params.row.id)}>
            <DeleteOutlined />
          </IconButton>
        </>
      ),
      sortable: false
    }
  ];

  return (
    <>
      <Box display="flex" justifyContent="space-between" mb={1}>
        <Search
          onChange={(e) => {
            handleSearch(e.target.value.trim());
          }}
          placeholder="Search projects..."
        />
        <Button variant="contained" color="primary" onClick={handleOpenModal}>
          ADD PROJECT
        </Button>
      </Box>
      <MainCard title="Projects">
        <Box style={{ height: 400, width: '100%' }}>
          <DataGrid
            rows={projects}
            columns={columns}
            pagination
            pageSizeOptions={[5, 10, 25]}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                  page: 0
                }
              }
            }}
            loading={isLoading}
            error={error}
            getRowId={(row) => row.id}
          />
        </Box>
        <ProjectForm
          open={open}
          onClose={handleCloseModal}
          onSubmit={selectedProject ? handleEditProject : handleAddProject}
          project={selectedProject}
        />
      </MainCard>
    </>
  );
}
