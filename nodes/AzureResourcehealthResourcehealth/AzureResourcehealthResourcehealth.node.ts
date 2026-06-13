import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureResourcehealthResourcehealth implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Resourcehealth Resourcehealth',
                name: 'N8nDevAzureResourcehealthResourcehealth',
                icon: { light: 'file:./azure-resourcehealth-resourcehealth.png', dark: 'file:./azure-resourcehealth-resourcehealth.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Resource Health Client.',
                defaults: { name: 'Azure Resourcehealth Resourcehealth' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureResourcehealthResourcehealthApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
