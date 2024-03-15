import {
  Button,
  Container,
  Group,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { ProjectCreate } from "@sdk/wip";
import { IconCheck } from "@tabler/icons-react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { projectService } from "~/services/project.service.js";
import { projectStore } from "~/stores/project.store.js";

export const Route = createFileRoute("/_protected/_global/new-project")({
  component: NewProjectPage,
});

function NewProjectPage() {
  const { register, handleSubmit } = useForm<ProjectCreate>({});

  const navigate = useNavigate();
  const addProject = projectStore.useAddProject();

  const createProject = async (project: ProjectCreate) => {
    const created = await projectService.createProject(project);
    addProject({
      id: created.id,
      name: created.name,
      settings: created.settings,
    });
    navigate({
      from: "/_protected/_global/new-project",
      to: `/projects/${created.id}`,
    });
  };

  return (
    <Container fluid className="h-full max-w-screen-sm py-8 space-y-8">
      <Stack justify="center" className="h-full">
        <Title size="h2">Create a new project</Title>
        <form className="space-y-4" onSubmit={handleSubmit(createProject)}>
          <Stack>
            <TextInput
              size="lg"
              label="Project Name"
              withAsterisk
              {...register("name")}
            />
            {/* <Controller
            control={control}
            name="settings.pmsProvider"
            render={({ field }) => (
              <Radio.Group
                label="Select a Project Management System"
                classNames={{ label: "mb-4" }}
                value={field.value}
                onChange={field.onChange}
              >
                <Grid className="max-w-2xl" columns={3}>
                  <Grid.Col span={1}>
                    <Radio
                      value=""
                      classNames={{
                        body: "items-center",
                        labelWrapper: "w-full",
                      }}
                      label={
                        <ConnectorCard
                          connector={{
                            name: "",
                            title: "None",
                            endpointPrefix: "/",
                            presetBaseUrl: "",
                            taskUrlPattern: "/",
                            endpoints: { projects: "/", tasks: "/" },
                          }}
                          selected={!field.value}
                        />
                      }
                    />
                  </Grid.Col>
                  {connectors.map((connector) => (
                    <Grid.Col key={connector.name} span={1}>
                      <Radio
                        value={connector.name}
                        classNames={{
                          body: "items-center",
                          labelWrapper: "w-full",
                        }}
                        label={
                          <ConnectorCard
                            connector={connector}
                            selected={field.value === connector.name}
                          />
                        }
                      />
                    </Grid.Col>
                  ))}
                </Grid>
              </Radio.Group>
            )}
          />
          {pmsProvider && (
            <>
              <TextInput
                label="PMS Endpoint"
                {...register("settings.pmsEndpoint")}
              />

              <TextInput
                label="Preset Username"
                value={selectedConnector?.presetUserName}
                readOnly
                classNames={{ input: "bg-black/5 border-0" }}
              />

              <Fieldset legend="Endpoints" className="space-y-4">
                <TextInput
                  label="Base"
                  value={`${pmsEndpoint}${selectedConnector?.endpointPrefix}`}
                  readOnly
                  classNames={{ input: "bg-black/5 border-0" }}
                />
                <TextInput
                  label="Projects"
                  value={`${pmsEndpoint}${selectedConnector?.endpointPrefix}${selectedConnector?.endpoints.projects}`}
                  readOnly
                  classNames={{ input: "bg-black/5 border-0" }}
                />
                <TextInput
                  label="Tasks"
                  value={`${pmsEndpoint}${selectedConnector?.endpointPrefix}${selectedConnector?.endpoints.tasks}`}
                  readOnly
                  classNames={{ input: "bg-black/5 border-0" }}
                />
                <TextInput
                  label="Task URL Pattern"
                  value={`${pmsEndpoint}${selectedConnector?.taskUrlPattern}`}
                  readOnly
                  classNames={{ input: "bg-black/5 border-0" }}
                />
              </Fieldset>
            </>
          )} */}

            <Group justify="center">
              <Button
                size="lg"
                type="submit"
                leftSection={<IconCheck className="w-5 h-5" />}
              >
                Create Project
              </Button>
            </Group>
          </Stack>
        </form>
      </Stack>
    </Container>
  );
}
